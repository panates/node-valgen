import { isValid } from 'date-fns/isValid';
import { parseISO } from 'date-fns/parseISO';
import { type Nullish } from 'ts-gems';
import {
  type Context,
  type ValidationOptions,
  validator,
} from '../../core/index.js';

/**
 * Validates that the value is a `Date` instance, with an optional
 * precision-trimming step. With `coerce: true`, also accepts a `number`
 * (epoch milliseconds) or a date-like `string` and converts it to a `Date`.
 * Without `coerce`, a date *string* is rejected even if well-formed ISO
 * 8601 - only actual `Date` instances validate by default.
 *
 * Strings accepted with `coerce: true`:
 * - `YYYY`, `YYYY-MM`, `YYYY-MM-DD`, then optionally a `T` or a space and
 *   `HH:mm`, `HH:mm:ss` or `HH:mm:ss.SSSSSS` (up to 6 fraction digits). Missing
 *   parts default to the first month, the first day and `00` for the time.
 *   An hour without minutes (`'2020-01-10T08'`) is rejected. `24:00` is
 *   read as midnight at the end of that day, as ISO 8601 allows.
 * - The compact form `YYYYMMDDHHmmss` (4 to 14 digits), optionally followed
 *   by `.` and up to 6 fraction digits. Its parts must form a real date and
 *   time (no month `13`, no hour `99`).
 * - A time zone of `Z`, `±HH` or `±HH:MM` (compact form: `Z`, `±HH` or
 *   `±HHMM`), with an offset from `-14:00` to `+14:00`.
 * - A string without a time zone, a date-only one included, is read as
 *   local time.
 *
 * A pre-built instance with default options is exported as `isDate` from
 * `valgen`.
 * @validator isDate
 * @param options - Validation options.
 * @returns The validated `Date` instance, with fields below `trim`'s
 *   precision zeroed out when `trim` is given.
 * @throws `Value is not valid date` if the input isn't (or can't be coerced
 *   into) a valid `Date`.
 * @example
 * ```ts
 * import { isDate, vg } from 'valgen';
 *
 * isDate(new Date(1)); // => new Date(1)
 * isDate('2020-01-10T08:30:15Z', { coerce: true });
 * // => new Date('2020-01-10T08:30:15Z')
 * vg.isDate({ trim: 'day', coerce: true })('2020-05-10T08:30:15.123');
 * // => new Date('2020-05-10T00:00:00')
 * isDate('2020-01-10', { coerce: true }); // => new Date(2020, 0, 10) (local time)
 * isDate('20200110083015+0300', { coerce: true });
 * // => new Date('2020-01-10T08:30:15+03:00')
 * isDate('2020-01-10'); // throws: 'Value is not valid date' (a string needs coerce)
 * isDate('2020-01-10T08:30+15:00', { coerce: true });
 * // throws: 'Value is not valid date' (offset out of range)
 * ```
 */
export function isDate(options?: isDate.Options) {
  const trim = options?.trim;
  return validator<Date, Date | number | string>(
    isDate.name,
    (input: any, context: Context, _this) => {
      const coerce = options?.coerce ?? context.coerce;
      let d: Date | undefined;
      if (input instanceof Date) d = input;
      else if (coerce) {
        if (typeof input === 'number') d = new Date(input);
        else if (typeof input === 'string') {
          const parsed = coerceDateString(input);
          if (parsed) {
            // `Date` reads an offset only as ±HH:MM, while ISO 8601 (and
            // isDateString) also allows ±HH, so complete it first.
            const value = parsed.value;
            d = new Date(HOUR_ONLY_OFFSET.test(value) ? value + ':00' : value);
          }
        }
      }
      if (isValid(d)) {
        setPrecision(d!, trim);
        return d!;
      }
      context.fail(_this, `Value is not valid date`, input, {
        ...options,
      });
    },
    options,
  );
}

/** Types that belong to {@link isDate}. */
export namespace isDate {
  /** A date/time precision, from `year` down to `milliseconds`, plus `tz` (time zone). Short and long names are equal (`'min'` is `'minutes'`). */
  export type Precision =
    | 'year'
    | 'yr'
    | 'month'
    | 'mo'
    | 'day'
    | 'd'
    | 'hours'
    | 'hr'
    | 'minutes'
    | 'min'
    | 'seconds'
    | 'sec'
    | 'milliseconds'
    | 'ms'
    | 'tz';

  /** Options for {@link isDate}. */
  export interface Options extends ValidationOptions {
    /** Zeroes out the resulting `Date`'s fields below this precision (e.g. `'day'` zeroes hours/minutes/seconds/ms); only `year` through `seconds` have an effect - `milliseconds`/`ms`/`tz` are no-ops. */
    trim?: Precision;
  }
}

/**
 * Validates that the value is (or, with `coerce: true`, can be normalized
 * into) a date-formatted string within a `[precisionMin, precisionMax]`
 * range. Accepts ISO-8601-like strings as well as `Date`/`number` values.
 *
 * Accepted strings:
 * - `YYYY`, `YYYY-MM`, `YYYY-MM-DD`, then optionally a `T` or a space and
 *   `HH:mm`, `HH:mm:ss` or `HH:mm:ss.SSSSSS` (up to 6 fraction digits). An
 *   hour without minutes (`'2020-01-10T08'`) is rejected. `24:00` (the end
 *   of the day, as ISO 8601 allows) is accepted and returned as given.
 * - The compact form `YYYYMMDDHHmmss` (4 to 14 digits, e.g. `20201101`),
 *   optionally followed by `.` and up to 6 fraction digits. Its parts must
 *   form a real date and time (no month `13`, no hour `99`).
 * - A time zone of `Z`, `±HH` or `±HH:MM` (compact form: `Z`, `±HH` or `±HHMM`),
 *   with an offset hour from `00` to `14`; `+15:00` is rejected.
 *
 * The default `precisionMin` is `'minutes'`, so a date-only string fails
 * unless `precisionMin` is set lower. A `precisionMin` above `precisionMax`
 * is lowered to `precisionMax` (the error message then names the lowered
 * value).
 *
 * A pre-built instance with default options is exported as `isDateString`
 * from `valgen`.
 * @validator isDateString
 * @param options - Validation options.
 * @returns The input unchanged when valid (a `Date` or `number` input stays
 *   a `Date` or `number`), or, with `coerce: true`, the normalized/trimmed
 *   date string.
 * @throws `Minimum date precision should be <precisionMin>` if the parsed
 *   precision is below `precisionMin`.
 * @throws `Maximum date precision should be <precisionMax>` if the parsed
 *   precision is above `precisionMax` (and the input wasn't already a `Date`).
 * @throws `Value "<input>" is not a valid date string` if the input can't
 *   be parsed as a date at all.
 * @example
 * ```ts
 * import { isDateString, vg } from 'valgen';
 *
 * isDateString('2020-01-10T08:30:15Z'); // => '2020-01-10T08:30:15Z'
 * vg.isDateString({ precisionMin: 'day' })('2020-11-01'); // => '2020-11-01'
 * vg.isDateString({ coerce: true, trim: true, precisionMax: 'day' })('2020-11-01T00:00:00+03:00');
 * // => '2020-11-01'
 * vg.isDateString({ precisionMin: 'day' })('20201101'); // => '20201101'
 * isDateString('2020-01-10 08:30', { coerce: true }); // => '2020-01-10T08:30:00'
 * isDateString('2020-01-10');
 * // throws: 'Minimum date precision should be minutes'
 * isDateString('2020-01-10T08');
 * // throws: 'Value "2020-01-10T08" is not a valid date string'
 * vg.isDateString({ precisionMin: 'seconds', precisionMax: 'day' })('2020-01');
 * // throws: 'Minimum date precision should be day'
 * ```
 */
export function isDateString(options?: isDateString.Options) {
  const trim = options?.trim;
  const precisionMax = options?.precisionMax || 'tz';
  const precisionMaxIdx = PRECISION_INDEX[precisionMax] || 8;
  let precisionMin = options?.precisionMin || 'minutes';
  const precisionMinIdx = Math.min(
    precisionMaxIdx,
    PRECISION_INDEX[precisionMin] || 6,
  );
  precisionMin = (PRECISION_INDEX_KEYS[
    PRECISION_INDEX_VALUES.indexOf(precisionMinIdx)
  ] || precisionMin) as any;
  return validator<string, Date | number | string>(
    isDateString.name,
    (input: any, context: Context, _this): Nullish<string> => {
      const coerce = options?.coerce ?? context.coerce;
      const parsed = coerceDateString(input, {
        trimPrecision: trim ? precisionMax : undefined,
        separators: options?.separators,
      });
      if (parsed) {
        if (parsed.precision < precisionMinIdx) {
          context.fail(
            _this,
            `Minimum date precision should be ${precisionMin}`,
            input,
            options,
          );
        }
        if (parsed.precision > precisionMaxIdx && !(input instanceof Date)) {
          context.fail(
            _this,
            `Maximum date precision should be ${precisionMax}`,
            input,
            options,
          );
        }
        return coerce ? parsed.value : input;
      }
      context.fail(
        _this,
        `Value "${input}" is not a valid date string`,
        input,
        options,
      );
    },
    options,
  );
}

/** Types that belong to {@link isDateString}. */
export namespace isDateString {
  /** Same as {@link isDate.Precision}. */
  export type Precision = isDate.Precision;
  /** Options for {@link isDateString}. */
  export interface Options extends ValidationOptions {
    /** The minimum precision the input string must carry (e.g. `'day'` rejects a bare year). @defaultValue 'minutes' */
    precisionMin?: Precision;
    /** The maximum precision accepted; a string more precise than this fails unless the input was already a `Date` or `trim` is set. @defaultValue 'tz' */
    precisionMax?: Precision;
    /** Truncates to `precisionMax` instead of rejecting more precise input. The truncated string is returned only with `coerce: true`; without it the input is returned unchanged. @defaultValue false */
    trim?: boolean;
    /** When coercing, controls whether `-`/`:`/`T` separators are included in the output (`false` produces a compact form like `20201101102345.123`). @defaultValue true */
    separators?: boolean;
  }
}

/** An offset of hours only (`+03`) at the end of a coerced date string. */
const HOUR_ONLY_OFFSET = /T[\d:.]+[+-]\d{2}$/;

// noinspection RegExpUnnecessaryNonCapturingGroup
const DATE_PATTERN =
  /^(\d{4})(?:-(0[0-9]|1[0-2]))?(?:-([0-2][0-9]|3[0-1]))?(?:[T ](?:([0-1][0-9]|2[0-4]):([0-5][0-9])(?::([0-5][0-9]))?(?:\.(\d{0,6}))?)?((?:[+-](0[0-9]|1[0-4])(?::(\d{2}))?)|Z)?)?$/;
const DATE_PATTERN2 =
  /^(\d{4,14})(?:\.(\d{1,6}))?(?:(?:([+-])(0[0-9]|1[0-4])(\d{2})?)|Z)?$/;

function coerceDateString(
  input: any,
  options: {
    trimPrecision?: isDate.Precision;
    separators?: boolean;
  } = {},
): Nullish<{
  value: string;
  precision: number;
}> {
  const { trimPrecision } = options;
  const separators = options.separators ?? true;
  const precisionIndex =
    (trimPrecision ? PRECISION_INDEX[trimPrecision] : 9) || 9;
  let dateParts: (string | undefined)[] | undefined;
  let detectedPrecision: number;
  if (input instanceof Date || typeof input === 'number') {
    const d = typeof input === 'number' ? new Date(input) : input;
    if (!isValid(d)) return;
    dateParts = [
      String(d.getFullYear()).padStart(4, '0'),
      String(d.getMonth() + 1).padStart(2, '0'),
      String(d.getDate()).padStart(2, '0'),
      String(d.getHours()).padStart(2, '0'),
      String(d.getMinutes()).padStart(2, '0'),
      String(d.getSeconds()).padStart(2, '0'),
    ];
    if (precisionIndex >= 7)
      if (d.getMilliseconds() > 0)
        dateParts.push(String(d.getMilliseconds()).padStart(3, '0'));
      else dateParts.push('');
    if (precisionIndex >= 8) {
      const tzOffset = d.getTimezoneOffset();
      const tz =
        (tzOffset > 0 ? '-' : '+') +
        String(Math.floor(Math.abs(tzOffset) / 60)).padStart(2, '0') +
        ':' +
        String(Math.abs(tzOffset) % 60).padStart(2, '0');
      dateParts.push(tz);
    }
  } else if (typeof input === 'string') {
    let m = DATE_PATTERN.exec(input);
    if (m && (isPlainDate(m) || isValid(parseISO(input)))) {
      m.shift();
      dateParts = m;
    } else {
      m = DATE_PATTERN2.exec(input);
      if (m) {
        const parts = [
          m[1].substring(0, 4),
          m[1].substring(4, 6),
          m[1].substring(6, 8),
          m[1].substring(8, 10),
          m[1].substring(10, 12),
          m[1].substring(12, 14),
          m[2],
          // The pattern does not capture `Z`, so read it from the input.
          m[3]
            ? m[3] + m[4] + (m[5] ? ':' + m[5] : '')
            : input.endsWith('Z')
              ? 'Z'
              : '',
        ];
        // The compact pattern only counts digits, so check the parts form a
        // real date (no month 13, no hour 99) the same way as the long form.
        if (
          isPlainCompactDate(parts) ||
          isValid(parseISO(compactPartsToISO(parts)))
        )
          dateParts = parts;
      }
    }
  }
  if (!dateParts) return;
  detectedPrecision = dateParts[7] ? 8 : dateParts.findIndex(v => !v);
  if (detectedPrecision < 0) detectedPrecision = Math.min(dateParts.length, 8);
  let value = dateParts[0] || '0000';
  if (precisionIndex > 1)
    value += (separators ? '-' : '') + (dateParts[1] || '01');
  if (precisionIndex > 2)
    value += (separators ? '-' : '') + (dateParts[2] || '01');
  if (precisionIndex > 3)
    value += (separators ? 'T' : '') + (dateParts[3] || '00');
  if (precisionIndex > 4)
    value += (separators ? ':' : '') + (dateParts[4] || '00');
  if (precisionIndex > 5)
    value += (separators ? ':' : '') + (dateParts[5] || '00');
  if (precisionIndex > 6) value += dateParts[6] ? '.' + dateParts[6] : '';
  if (precisionIndex > 7) value += dateParts[7] || '';
  return {
    value,
    precision: Math.min(precisionIndex, detectedPrecision),
  };
}

/*
 * The checks below tell that a match is surely a real date, so that the much
 * slower `parseISO` can be skipped: a day every month has, with a time of day
 * before 24:00. A match they do not accept may still be valid.
 */

/** For a `DATE_PATTERN` match of `YYYY-MM-DD`, alone or with a time. */
function isPlainDate(m: RegExpExecArray): boolean {
  if (!(m[2] > '00' && m[3] > '00' && m[3] < '29')) return false;
  return m[0].length === 10 || (m[4] < '24' && !!m[6] && !(m[10] > '59'));
}

/** For the parts of `YYYYMMDD` or `YYYYMMDDHHmmss`. */
function isPlainCompactDate(parts: string[]): boolean {
  const [, month, day, hour, minute, second] = parts;
  return (
    month > '00' &&
    month < '13' &&
    day.length === 2 &&
    day > '00' &&
    day < '29' &&
    (!hour ||
      (second.length === 2 && hour < '24' && minute < '60' && second < '60'))
  );
}

/** Builds an ISO 8601 string from the parts of a compact date string. */
function compactPartsToISO(parts: (string | undefined)[]): string {
  let s = parts[0]!;
  if (parts[1]) s += '-' + parts[1];
  if (parts[2]) s += '-' + parts[2];
  if (parts[3]) s += 'T' + parts[3] + ':' + (parts[4] || '00');
  if (parts[5]) s += ':' + parts[5];
  return s;
}

const PRECISION_INDEX: Record<isDate.Precision, number> = {
  year: 1,
  yr: 1,
  month: 2,
  mo: 2,
  day: 3,
  d: 3,
  hours: 4,
  hr: 4,
  minutes: 5,
  min: 5,
  seconds: 6,
  sec: 6,
  milliseconds: 7,
  ms: 7,
  tz: 8,
};
const PRECISION_INDEX_KEYS = Object.keys(PRECISION_INDEX);
const PRECISION_INDEX_VALUES = Object.values(PRECISION_INDEX);

function setPrecision(d: Date, precision?: string) {
  switch (precision) {
    case 'year':
    case 'yr': {
      d.setMonth(0, 1);
      d.setHours(0, 0, 0, 0);
      break;
    }
    case 'month':
    case 'mo': {
      d.setDate(1);
      d.setHours(0, 0, 0, 0);
      break;
    }
    case 'day':
    case 'd': {
      d.setHours(0, 0, 0, 0);
      break;
    }
    case 'hours':
    case 'hr': {
      d.setMinutes(0, 0, 0);
      break;
    }
    case 'minutes':
    case 'min': {
      d.setSeconds(0, 0);
      break;
    }
    case 'seconds':
    case 'sec': {
      d.setMilliseconds(0);
      break;
    }
  }
}
