import { expect } from 'expect';
import {
  iif,
  isDefined,
  isEmpty,
  isNumber,
  isString,
  validator,
  vg,
} from 'valgen';

describe('iif', () => {
  it('should return first argument if check success, return second else', () => {
    expect(iif(isEmpty, 1, 2)('')).toStrictEqual(1);
    expect(iif(isEmpty, 1, 2)('-')).toStrictEqual(2);
  });

  it('should call first validator if check success, call second else', () => {
    expect(
      iif(isDefined, isString, isNumber)(1, { coerce: true }),
    ).toStrictEqual('1');
    expect(
      iif(isEmpty, isString, isNumber)('2', { coerce: true }),
    ).toStrictEqual(2);
  });

  it('should take a check that fails in any way as not held', () => {
    const boom = validator('boom', () => {
      throw new Error('boom');
    });
    const badOnFail = vg.isNumber({
      onFail: () => {
        throw new Error('onFail');
      },
    });
    const plain: any = (x: any) => {
      if (x !== 1) throw new Error('no');
    };
    for (const check of [boom, badOnFail, plain])
      expect(iif(check, 'then', 'else')('x')).toStrictEqual('else');
    expect(iif(plain, 'then', 'else')(1)).toStrictEqual('then');
    expect(iif(isNumber, 'then')('x')).toStrictEqual(undefined);
  });

  it('should not give the options of the call to the check', () => {
    const rule = iif(isNumber, 'then', 'else');
    expect(rule('5', { coerce: true })).toStrictEqual('else');
  });

  it('should report a failure of the chosen rule only', () => {
    const rule = iif(isString, vg.lengthMin(3), isNumber);
    expect(rule.silent('ab').errors?.map(e => e.rule)).toStrictEqual(['isGte']);
    expect(rule.silent(true).errors?.map(e => e.rule)).toStrictEqual([
      'isNumber',
    ]);
    expect(() => rule(true)).toThrow('Value must be a number');
  });
});
