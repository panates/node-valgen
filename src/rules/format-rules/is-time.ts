import type { Nullish } from 'ts-gems';
import {
  type Context,
  type ValidationOptions,
  validator,
} from '../../core/index.js';

const TIME_PATTERN = /^(\d{2}):?(\d{2})(?::?(\d{2}))?(?:\.(\d{1,3}))?$/;

/**
 * Validates (and optionally coerces) a time-of-day value in `HH:mm`,
 * `HH:mm:ss`, or `HH:mm:ss.SSS` format, with or without separators. Not a
 * wrapper around `@browsery/validator` - it uses its own regex and checks
 * hour ≤ 23, minutes/seconds ≤ 59.
 *
 * Accepted strings: two-digit hours and minutes (`HH:mm` or `HHmm`), then
 * optional two-digit seconds (`:ss` or `ss`), then an optional fraction of 1
 * to 3 digits (`.S` to `.SSS`). Each `:` is optional on its own, so
 * `12:3015` also passes, and the fraction may follow the minutes
 * (`12:30.5`). A one-digit hour, such as `9:30`, fails.
 *
 * Coercion: the rule's own `coerce` option is used; when it is not set, the
 * `coerce` of the call is used (`options?.coerce ?? context.coerce`). With
 * coercion, a `Date` is converted to a `HH:mm:ss` string in local time (with
 * `.SSS` added when it has milliseconds), and a valid string is rewritten in
 * colon-separated form (the fraction is kept as given). Without coercion, a
 * `Date` input fails and a valid string is returned unchanged.
 *
 * A pre-built instance with default options is exported as `isTime` from
 * `valgen`; it has no `coerce` option, so it coerces only when the call
 * passes `coerce: true`. `valgen` also exports `toTime`, which is
 * `vg.isTime({ coerce: true })`.
 *
 * @param options - Validation options. See the coercion rules above.
 * @returns The validated (and possibly coerced) time string.
 * @throws `Value must be a valid Time` when the input isn't a recognized
 *   time-of-day value.
 *
 * @example
 * ```ts
 * import { isTime, toTime } from 'valgen';
 *
 * isTime('12:30', { coerce: true }); // => '12:30'
 * isTime('1230', { coerce: true }); // => '12:30'
 * isTime('1230'); // => '1230' (returned unchanged without coerce)
 * isTime(new Date('2025-01-10T08:30:15'), { coerce: true }); // => '08:30:15'
 * isTime(new Date('2025-01-10T08:30:15')); // throws ValidationError: "Value must be a valid Time"
 * isTime('25:00'); // throws ValidationError: "Value must be a valid Time"
 *
 * toTime('1230'); // => '12:30'
 * toTime(new Date('2025-01-10T08:30:15')); // => '08:30:15'
 * ```
 * @validator isTime
 */
export function isTime(options?: isTime.Options) {
  return validator<string, string | Date>(
    isTime.name,
    (input: unknown, context: Context, _this): Nullish<string> => {
      if (input != null) {
        const coerce = options?.coerce ?? context.coerce;
        let str: any;
        if (input instanceof Date && coerce) {
          str =
            String(input.getHours()).padStart(2, '0') +
            ':' +
            String(input.getMinutes()).padStart(2, '0') +
            ':' +
            String(input.getSeconds()).padStart(2, '0');
          if (input.getMilliseconds()) {
            str += '.' + String(input.getMilliseconds()).padStart(3, '0');
          }
          return str;
        } else str = input;
        if (str && typeof str === 'string') {
          const m = TIME_PATTERN.exec(str);
          if (m) {
            if (
              parseInt(m[1]) <= 23 &&
              parseInt(m[2]) <= 59 &&
              (!m[3] || parseInt(m[3]) <= 59)
            ) {
              if (!coerce) return str;
              let out = m[1];
              if (m[2]) out += ':' + m[2];
              if (m[3]) out += ':' + m[3];
              if (m[4]) out += '.' + m[4];
              return out;
            }
          }
        }
      }
      context.fail(_this, `Value must be a valid Time`, input);
    },
    options,
  );
}

/** Types that belong to {@link isTime}. */
export namespace isTime {
  /** Options for {@link isTime}. It adds none of its own to {@link ValidationOptions}. */
  export interface Options extends ValidationOptions {}
}
