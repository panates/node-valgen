import { expect } from 'expect';
import { forwardRef, isNumber, isString } from 'valgen';

describe('forwardRef', () => {
  it('should forward reference', () => {
    expect(forwardRef(() => isString)(1, { coerce: true })).toStrictEqual('1');
  });

  it('should run the rule the function returns on each call', () => {
    let current: any = isNumber;
    const rule = forwardRef(() => current);
    expect(rule(1)).toStrictEqual(1);
    expect(rule.silent('a').errors?.[0].rule).toStrictEqual('isNumber');
    expect(() => rule('a')).toThrow('Value must be a number');
    current = isString;
    expect(rule('a')).toStrictEqual('a');
    expect(() => rule(1)).toThrow('Value must be a string');
  });
});
