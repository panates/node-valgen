import validatorJS from '@browsery/validator';
import { expect } from 'expect';
import { isMobilePhone, vg } from 'valgen';
import { MOBILE_PHONE_LOCALES } from '../../src/helpers/mobile-phone-locales.js';

/** Counts the patterns that are tested while `fn` runs. */
function countPatterns(fn: () => any): number {
  const original = RegExp.prototype.test;
  let count = 0;
  RegExp.prototype.test = function (input) {
    count++;
    return original.call(this, input);
  };
  try {
    fn();
  } finally {
    RegExp.prototype.test = original;
  }
  return count;
}

describe('isMobilePhone', () => {
  it('should validate value is a valid mobile phone number (default any locale)', () => {
    expect(isMobilePhone('+14155552671')).toStrictEqual('+14155552671');
  });

  it('should throw for invalid mobile phone number', () => {
    expect(() => isMobilePhone('12345')).toThrow(
      'Value must be a valid Mobile Phone Number',
    );
    expect(() => isMobilePhone(undefined as any)).toThrow(
      'Value must be a valid Mobile Phone Number',
    );
  });

  it('should validate using an explicit locale', () => {
    const fn = vg.isMobilePhone({ locale: 'en-US' });
    expect(fn('+14155552671')).toStrictEqual('+14155552671');
    expect(() => fn('not-a-phone')).toThrow(
      'Value must be a valid Mobile Phone Number',
    );
  });

  it('should validate using an array of locales', () => {
    const fn = vg.isMobilePhone({ locale: ['en-US', 'tr-TR'] });
    expect(fn('+905321234567')).toStrictEqual('+905321234567');
    expect(() => fn('12345')).toThrow(
      'Value must be a valid Mobile Phone Number',
    );
  });

  it('should require country code with strictMode option', () => {
    const fn = vg.isMobilePhone({ locale: 'tr-TR', strictMode: true });
    expect(fn('+905321234567')).toStrictEqual('+905321234567');
    expect(() => fn('5321234567')).toThrow(
      'Value must be a valid Mobile Phone Number',
    );
  });

  describe('without a locale', () => {
    it('should accept a number in each way it can be written', () => {
      const numbers = [
        ...['+905321234567', '905321234567', '05321234567', '5321234567'],
        ...['+4915112345678', '+447911123456', '+1 415 555 2671'],
        // Not in the place the index looks at: found by trying every locale.
        ...['+39 394737236', '+45 59218806', '(415) 555-2671'],
      ];
      for (const s of numbers) {
        expect(isMobilePhone(s)).toStrictEqual(s);
        expect(vg.isMobilePhone({ locale: 'any' })(s)).toStrictEqual(s);
      }
    });

    it('should require the plus with strictMode', () => {
      const rule = vg.isMobilePhone({ strictMode: true });
      expect(rule('+905321234567')).toStrictEqual('+905321234567');
      for (const s of ['905321234567', '05321234567', '5321234567'])
        expect(() => rule(s)).toThrow('Value must be a valid Mobile Phone');
    });

    it('should give the same result as the library', () => {
      const starts = ['+', '', '0', '+0', '00', ' +'];
      let valid = 0;
      for (let code = 1; code < 1000; code += 3) {
        for (let length = 0; length < 12; length++) {
          const digits = String(code * 7919 + 1234567891234).slice(-length);
          const s = starts[(code + length) % 6] + code + digits;
          const expected = validatorJS.isMobilePhone(s, 'any');
          if (expected) valid++;
          expect([s, !isMobilePhone.silent(s).errors]).toStrictEqual([
            s,
            expected,
          ]);
        }
      }
      expect(valid).toBeGreaterThan(100);
    });

    it('should try the likely locales first', () => {
      const count = (s: string) => countPatterns(() => isMobilePhone(s));
      isMobilePhone('+905321234567');
      expect(count('+905321234567')).toBeLessThan(5);
      expect(count('905321234567')).toBeLessThan(5);
      expect(count('+14155552671')).toBeLessThan(10);
      // Only the 96th locale of the library accepts this one.
      expect(count('210190')).toBeLessThan(40);
    });

    it('should know every locale of the library', () => {
      // If this fails, run `pnpm run phone-locales`.
      expect(Object.keys(MOBILE_PHONE_LOCALES).sort()).toStrictEqual(
        [...validatorJS.isMobilePhoneLocales].sort(),
      );
    });
  });
});
