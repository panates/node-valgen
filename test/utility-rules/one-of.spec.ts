import { expect } from 'expect';
import { isNull, isNumber, isObject, isString, vg } from 'valgen';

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
});
