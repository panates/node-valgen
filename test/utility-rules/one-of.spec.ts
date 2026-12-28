import { expect } from 'expect';
import { forwardRef, isNull, isNumber, isObject, isString, vg } from 'valgen';

describe('oneOf', () => {
  it('should return one of valid values', () => {
    const c = vg.oneOf([isNull, isNumber]);
    expect(c(6)).toStrictEqual(6);
    expect(c(null)).toStrictEqual(null);
    // Reports the last candidate's own error directly, not a generic message.
    expect(() => c('x' as any)).toThrow('Value must be a number');
  });

  it('should return one of valid object using discriminator', () => {
    const c = vg.oneOf([
      isString,
      [isObject, { kind: vg.isEqual('dog') }],
      [isObject, { kind: vg.isEqual('cat') }],
      vg.isEqual(5),
    ]);
    expect(
      c({
        kind: 'cat',
        name: 'Molly',
      }),
    ).toStrictEqual({
      kind: 'cat',
      name: 'Molly',
    });
    expect(
      c({
        kind: 'dog',
        name: 'Daisy',
      }),
    ).toStrictEqual({
      kind: 'dog',
      name: 'Daisy',
    });
    expect(c('Daisy')).toStrictEqual('Daisy');
    expect(c(5)).toStrictEqual(5);
    expect(c(null)).toStrictEqual(null);
    expect(() => c(1)).toThrow('Value must be equal to "5"');
    expect(() =>
      c({
        kind: 'bird',
        name: 'Bluey',
      }),
    ).toThrow('Value must be equal to "5"');
  });

  it('should move on to the next rule if a discriminator throws unexpectedly', () => {
    const throwing = (() => {
      throw new Error('boom');
    }) as any;
    const c = vg.oneOf([[isObject, { kind: throwing }], isNumber]);
    expect(c(5)).toStrictEqual(5);
    // isNumber (the next candidate) is what ultimately fails and reports.
    expect(() => c({ kind: 'x' } as any)).toThrow('Value must be a number');
  });

  it('should move on to the next rule if a rule throws unexpectedly', () => {
    const throwing = (() => {
      throw new Error('boom');
    }) as any;
    const c = vg.oneOf([throwing, isNumber]);
    expect(c(5)).toStrictEqual(5);
    expect(() => c('x' as any)).toThrow('Value must be a number');
  });

  it('should report the actual candidate error directly instead of a generic message', () => {
    const buggy = (() => {
      throw new TypeError('unexpected bug');
    }) as any;
    const c = vg.oneOf([buggy]);
    expect(() => c('anything')).toThrow('unexpected bug');
  });

  it('should still fall back to a generic message when there is nothing to report', () => {
    const c = vg.oneOf([]);
    expect(() => c('anything' as any)).toThrow(
      "Value didn't match one of required rules",
    );
  });

  it('should fail when the last entry is a tuple skipped for non-object input', () => {
    const c = vg.oneOf([isNumber, [isObject, { kind: vg.isEqual('a') }]]);
    expect(() => c('x' as any)).toThrow('Value must be a number');
    const only = vg.oneOf([[isObject, { kind: vg.isEqual('a') }]]);
    expect(() => only('x' as any)).toThrow(
      "Value didn't match one of required rules",
    );
    expect(only({ kind: 'a' })).toStrictEqual({ kind: 'a' });
  });

  it('should not take a failed detectCircular rule for the next one', () => {
    const rule = vg.oneOf([
      vg.isObject({ a: isNumber }, { detectCircular: true }),
      vg.isObject({ b: isNumber }, { detectCircular: true }),
    ]);
    expect(rule({ b: 1 })).toStrictEqual({ b: 1 });
    expect(() => rule({ b: 'x' })).toThrow('Value must be a number');
  });

  it('should leave the context usable for the rules after it', () => {
    const rule = vg.isArray(vg.oneOf([isNumber, vg.oneOf([vg.isEqual('a')])]));
    const r = rule.silent([1, 'b', 'a', 'c'], { label: 'L' });
    expect(r.errors?.map(e => [e.index, e.rule, e.label])).toStrictEqual([
      [1, 'oneOf', 'L'],
      [3, 'oneOf', 'L'],
    ]);
  });

  it('should report the root name that a tried object set', () => {
    const rule = vg.oneOf([vg.isObject({ a: isNumber }, { name: 'Named' })]);
    const r = vg.allOf([rule]).silent({ a: 'x' });
    expect(r.errors?.[0].root).toStrictEqual('Named');
  });

  describe('with detectCircular rules inside another rule', () => {
    const options = { detectCircular: true };
    const a = vg.isObject({ a: isNumber }, options);
    const b = vg.isObject({ b: isNumber }, options);

    it('should validate the input with every candidate', () => {
      const rule = vg.isArray(vg.oneOf([a, b]));
      expect(rule([{ b: 1 }, { a: 1 }])).toStrictEqual([{ b: 1 }, { a: 1 }]);
      expect(() => rule([{ b: 'x' }])).toThrow('Value must be a number');
    });

    it('should forget what a failed candidate converted', () => {
      const candidates = [
        vg.isObject({ p: a, q: vg.isEqual(1) }, options),
        vg.isObject({ p: a, q: vg.isEqual(2) }, options),
      ];
      const inner = vg.isObject({ x: vg.oneOf(candidates) });
      const outer = vg.isObject({ x: vg.oneOf(candidates) }, options);
      for (const rule of [inner, outer]) {
        expect(() => rule({ x: { p: { a: 'x' }, q: 2 } })).toThrow(
          'Value must be a number',
        );
        expect(rule({ x: { p: { a: 1 }, q: 2 } })).toStrictEqual({
          x: { p: { a: 1 }, q: 2 },
        });
      }
    });

    it('should forget it for the rules that run after a failed oneOf', () => {
      const p = { a: 'x' };
      const pick = vg.oneOf([vg.isObject({ p: a }, options)]);
      const rule = vg.isObject({ x: pick, y: a }, options);
      const r = rule.silent({ x: { p }, y: p });
      expect(r.errors?.map(e => e.location)).toStrictEqual(['x', 'y.a']);
    });

    it('should find a cycle through a candidate', () => {
      const node: any = vg.isObject(
        {
          id: isNumber,
          next: vg.optional(vg.oneOf([isString, forwardRef(() => node)])),
        },
        options,
      );
      const input: any = { id: 1 };
      input.next = { id: 2, next: input };
      const out = node(input);
      expect(out.next.id).toStrictEqual(2);
      expect(out.next.next).toBe(out);
    });
  });

  it('should not put the name of a candidate on its own issue at the root', () => {
    const rule = vg.oneOf([vg.isObject({ a: isNumber }, { name: 'Named' })]);
    expect(rule.silent({ a: 'x' }).errors?.[0].root).toStrictEqual(undefined);
  });
});
