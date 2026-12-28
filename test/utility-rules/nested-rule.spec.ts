import { expect } from 'expect';
import { Context, isNumber, validator, vg } from 'valgen';

const wrappers = {
  required: vg.required,
  optional: vg.optional,
  nullable: vg.nullable,
} as Record<string, (rule: any) => any>;

describe('rules that wrap one rule', () => {
  for (const [name, wrap] of Object.entries(wrappers)) {
    describe(name, () => {
      it('should report a failure of the wrapped rule as its own issue', () => {
        const issue = { message: 'Value must be a number', rule: 'isNumber' };
        const rule = wrap(isNumber);
        expect(rule.silent('x')).toStrictEqual({
          errors: [{ ...issue, value: 'x' }],
        });
        expect(() => rule('x')).toThrow('Value must be a number');
        expect(() => rule('x', undefined, new Context())).toThrow(
          'Value must be a number',
        );
      });

      it('should report an error the wrapped rule throws', () => {
        const boom = validator('boom', () => {
          throw new Error('boom');
        });
        expect(wrap(boom).silent(1)).toStrictEqual({
          errors: [{ message: 'boom', rule: 'boom', value: 1 }],
        });
      });

      it('should apply the options of the wrapped rule', () => {
        expect(wrap(vg.isNumber({ coerce: true }))('5')).toStrictEqual(5);
        const own = vg.isNumber({ onFail: () => 'own message' });
        expect(() => wrap(own)('x')).toThrow('own message');
      });
    });
  }
});
