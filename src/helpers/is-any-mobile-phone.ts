import validatorJS, { type IsMobilePhoneOptions } from '@browsery/validator';
import { MOBILE_PHONE_LOCALES } from './mobile-phone-locales.js';

/** Locales by the first three digits after `+`. */
let byCode: string[][] | undefined;
/** Locales by the length and first digit of a number without `+`. */
let byShape: string[][];

/**
 * Checks a mobile phone number against every locale, with the same result as
 * `validatorJS.isMobilePhone(input, 'any', options)`.
 * @param input - The number to check.
 * @param options - The options of the library.
 * @returns `true` when at least one locale accepts the number.
 */
export function isAnyMobilePhone(
  input: string,
  options: IsMobilePhoneOptions,
): boolean {
  /*
   * The library tries its 169 patterns one after the other, which takes about
   * 3 µs for a locale near the end. So the likely locales go first. They only
   * set the order: when none of them accepts the number, the library still
   * tries them all. Without that, an outdated table, or a number written with
   * spaces, would make a valid number fail.
   */
  if (!byCode) buildIndex();
  if (input[0] === '+') {
    if (accepts(byCode![codeAt(input, 1)], input, options)) return true;
  } else if (
    // From this length on, the calling code may be there without the plus.
    (input.length > 10 && accepts(byCode![codeAt(input, 0)], input, options)) ||
    accepts(
      byShape[shapeOf(input.charCodeAt(0) - 48, input.length)],
      input,
      options,
    )
  ) {
    return true;
  }
  return validatorJS.isMobilePhone(input, 'any', options);
}

function accepts(
  locales: string[] | undefined,
  input: string,
  options: IsMobilePhoneOptions,
): boolean {
  return !!locales && validatorJS.isMobilePhone(input, locales as any, options);
}

/** The number three characters make. It is of no use if one is not a digit. */
function codeAt(input: string, i: number): number {
  return (
    (input.charCodeAt(i) - 48) * 100 +
    (input.charCodeAt(i + 1) - 48) * 10 +
    (input.charCodeAt(i + 2) - 48)
  );
}

function shapeOf(firstDigit: number, length: number): number {
  return length * 10 + firstDigit;
}

/** Done on the first call, so that importing valgen costs nothing. */
function buildIndex() {
  byCode = [];
  byShape = [];
  for (const [locale, entry] of Object.entries(MOBILE_PHONE_LOCALES)) {
    const [codes, shapes] = entry.split('|');
    for (const code of codes.split(' ')) {
      // '90' stands for 900 to 909.
      const size = 10 ** (3 - code.length);
      const start = Number(code) * size;
      for (let i = start; i < start + size; i++)
        (byCode[i] ??= []).push(locale);
    }
    for (let i = 0; i < shapes.length; i += 2) {
      const shape = shapeOf(Number(shapes[i]), parseInt(shapes[i + 1], 36));
      (byShape[shape] ??= []).push(locale);
    }
  }
}
