import { expect } from 'expect';
import { isBoolean, isNumber, isString, validator, vg } from 'valgen';

describe('pipe', () => {
  it('should pipe validations', () => {
    expect(vg.pipe([isString, vg.matches(/^[a-z]+$/)])('abc')).toStrictEqual(
      'abc',
    );
    expect(() => vg.pipe([isString, vg.matches(/^[a-z]+$/)])('123')).toThrow(
      'Value must match requested format',
    );
    expect(
      vg.pipe([isString, isNumber, isBoolean])(1 as any, { coerce: true }),
    ).toStrictEqual(true);
    expect(
      vg.pipe([isString, isNumber, isString])(1 as any, { coerce: true }),
    ).toStrictEqual('1');
  });

  it('should define return index', () => {
    expect(
      vg.pipe([isString, isNumber, vg.isGte(5)], { returnIndex: 0 })('123', {
        coerce: true,
      }),
    ).toStrictEqual('123');
    expect(
      vg.pipe([isString, isNumber, vg.isGte(5)], { returnIndex: 1 })('123', {
        coerce: true,
      }),
    ).toStrictEqual(123);
  });

  it('should stop at the first failing step and report only it', () => {
    let calls = 0;
    const count = validator('count', (input: unknown) => {
      calls++;
      return input;
    });
    const rule = vg.pipe([isNumber, vg.isGte(5), count]);
    expect(rule.silent(1).errors?.map(e => e.rule)).toStrictEqual(['isGte']);
    expect(calls).toStrictEqual(0);
    expect(() => rule(1)).toThrow('greater than or equal to 5');
  });

  it('should report an error a step throws as a failure of that step', () => {
    const boom = validator('boom', () => {
      throw new Error('boom');
    });
    const issue = vg.pipe([isNumber, boom]).silent(1).errors?.[0];
    expect(issue).toStrictEqual({ message: 'boom', rule: 'boom', value: 1 });
  });

  it('should apply the options of a step to that step only', () => {
    const seen: any[] = [];
    const spy = validator('spy', (input: unknown, context) => {
      seen.push([context.coerce, context.label, context.isRoot]);
      return input;
    });
    const rule = vg.pipe([
      vg.isNumber({ coerce: true, label: 'N' } as any),
      vg.isGte(5, { onFail: () => 'own message' }),
      spy,
    ]);
    expect(rule('7')).toStrictEqual(7);
    expect(seen).toStrictEqual([[undefined, undefined, true]]);
    expect(() => rule('1')).toThrow('own message');
  });

  it('should not show the root to a step that has options', () => {
    const seen: boolean[] = [];
    const spy = (options?: any) =>
      validator(
        'spy',
        (input: unknown, context) => {
          seen.push(context.isRoot);
          return input;
        },
        options,
      );
    vg.pipe([spy({}), spy()])(1);
    expect(seen).toStrictEqual([false, true]);
  });

  it('should not put the name of an object step on the issue of a later one', () => {
    const rule = vg.pipe([
      vg.isObject({ a: isNumber }, { name: 'Named' }),
      vg.isEqual(1),
    ]);
    const issue = rule.silent({ a: 1 }).errors?.[0];
    expect(issue?.rule).toStrictEqual('isEqual');
    expect(issue?.root).toStrictEqual(undefined);
  });

  it('should honour the options of a rule without the internal key', () => {
    const foreign: any = vg.isGte(5, { onFail: () => 'own message' });
    delete foreign[Symbol.for('kContextOptions')];
    expect(() => vg.pipe([isNumber, foreign])(1)).toThrow('own message');
  });
});
