import type { Type } from 'ts-gems';
import {
  Context,
  type ExecutionOptions,
  type Validator,
} from './core/index.js';
import * as vg from './rules/index.js';

export * from './constants.js';
export * from './core/index.js';
export * from './core/types.js';
const isInstanceOfCache = new WeakMap<Type, Validator>();

/** `vg.isAlpha()` with default options. See {@link vg.isAlpha}. */
const isAlpha = vg.isAlpha();
/** `vg.isAlphanumeric()` with default options. See {@link vg.isAlphanumeric}. */
const isAlphanumeric = vg.isAlphanumeric();
/** `vg.isAny()` with default options. See {@link vg.isAny}. */
const isAny = vg.isAny();
/**
 * `vg.isArray()` with no item rule: it only checks that the value is an
 * array. Use {@link vg.isArray} with an item rule to validate the items.
 */
const isArray = vg.isArray();
/** `vg.isAscii()` with default options. See {@link vg.isAscii}. */
const isAscii = vg.isAscii();
/** `vg.isBase64()` with default options. See {@link vg.isBase64}. */
const isBase64 = vg.isBase64();
/** `vg.isBigint()` with default options. See {@link vg.isBigint}. */
const isBigint = vg.isBigint();
/** `vg.isBoolean()` with default options. See {@link vg.isBoolean}. */
const isBoolean = vg.isBoolean();
/** `vg.isBtcAddress()` with default options. See {@link vg.isBtcAddress}. */
const isBtcAddress = vg.isBtcAddress();
/** `vg.isCreditCard()` with default options. See {@link vg.isCreditCard}. */
const isCreditCard = vg.isCreditCard();
/** `vg.isDate()` with default options. See {@link vg.isDate}. */
const isDate = vg.isDate();
/** `vg.isDateString()` with default options. See {@link vg.isDateString}. */
const isDateString = vg.isDateString();
/** `vg.isDecimal()` with default options. See {@link vg.isDecimal}. */
const isDecimal = vg.isDecimal();
/** `vg.isDefined()` with default options. See {@link vg.isDefined}. */
const isDefined = vg.isDefined();
/** `vg.isEAN()` with default options. See {@link vg.isEAN}. */
const isEAN = vg.isEAN();
/** `vg.isEmail()` with default options. See {@link vg.isEmail}. */
const isEmail = vg.isEmail();
/** `vg.isEmpty()` with default options. See {@link vg.isEmpty}. */
const isEmpty = vg.isEmpty();
/** `vg.isETHAddress()` with default options. See {@link vg.isETHAddress}. */
const isETHAddress = vg.isETHAddress();
/** `vg.isFQDN()` with default options. See {@link vg.isFQDN}. */
const isFQDN = vg.isFQDN();
/** `vg.isHex()` with default options. See {@link vg.isHex}. */
const isHex = vg.isHex();
/** `vg.isHexColor()` with default options. See {@link vg.isHexColor}. */
const isHexColor = vg.isHexColor();
/** `vg.isIBAN()` with default options. See {@link vg.isIBAN}. */
const isIBAN = vg.isIBAN();
/** `vg.isInteger()` with default options. See {@link vg.isInteger}. */
const isInteger = vg.isInteger();
/**
 * Checks that `input` is an instance of `clazz` and returns it.
 *
 * Unlike the other pre-built exports, this is not a {@link Validator}: it takes
 * the class and the input together and validates at once. It builds one
 * `vg.isInstanceOf(clazz)` validator per class and reuses it. Use
 * {@link vg.isInstanceOf} to get a validator you can compose.
 *
 * @param clazz - The class the value must be an instance of.
 * @param input - The value to validate.
 * @param options - Per-call execution options. With `coerce: true`, a plain
 *   object is turned into an instance of `clazz`.
 * @returns `input`, or the new instance when it was coerced.
 * @throws {@link ValidationError} with `Value must be an instance of "<class name>"`
 *   when `input` is not an instance of `clazz` and was not coerced.
 *
 * @example
 * ```ts
 * import { isInstanceOf } from 'valgen';
 *
 * class Point {}
 * const p = new Point();
 * isInstanceOf(Point, p); // => p
 * isInstanceOf(Point, {}); // throws: 'Value must be an instance of "Point"'
 * isInstanceOf(Point, {}, { coerce: true }); // => a new Point
 * ```
 */
const isInstanceOf = <T extends object>(
  clazz: Type<T>,
  input: any,
  options?: vg.isInstanceOf.Options,
) => {
  let fn = isInstanceOfCache.get(clazz);
  if (!fn) {
    fn = vg.isInstanceOf(clazz);
    isInstanceOfCache.set(clazz, fn);
  }
  return fn(input, options);
};
/** `vg.isIP()`: accepts an IPv4 or IPv6 address. See {@link vg.isIP}. */
const isIP = vg.isIP();
/** `vg.isIPRange()`: accepts an IPv4 or IPv6 CIDR range. See {@link vg.isIPRange}. */
const isIPRange = vg.isIPRange();
/** `vg.isISSN()` with default options. See {@link vg.isISSN}. */
const isISSN = vg.isISSN();
/** `vg.isJWT()` with default options. See {@link vg.isJWT}. */
const isJWT = vg.isJWT();
/** `vg.isLowercase()` with default options. See {@link vg.isLowercase}. */
const isLowercase = vg.isLowercase();
/** `vg.isMACAddress()` with default options. See {@link vg.isMACAddress}. */
const isMACAddress = vg.isMACAddress();
/** `vg.isMobilePhone()` with default options. See {@link vg.isMobilePhone}. */
const isMobilePhone = vg.isMobilePhone();
/** `vg.isNotEmpty()` with default options. See {@link vg.isNotEmpty}. */
const isNotEmpty = vg.isNotEmpty();
/** `vg.isNotNull()` with default options. See {@link vg.isNotNull}. */
const isNotNull = vg.isNotNull();
/** `vg.isNotNullish()` with default options. See {@link vg.isNotNullish}. */
const isNotNullish = vg.isNotNullish();
/** `vg.isNull()` with default options. See {@link vg.isNull}. */
const isNull = vg.isNull();
/** `vg.isNullish()` with default options. See {@link vg.isNullish}. */
const isNullish = vg.isNullish();
/** `vg.isNumber()` with default options. See {@link vg.isNumber}. */
const isNumber = vg.isNumber();
/**
 * `vg.isObject()` with no schema: it accepts any non-null object and keeps
 * every property. Use {@link vg.isObject} with a schema to validate properties.
 */
const isObject = vg.isObject();
/** `vg.isObjectId()` with default options. See {@link vg.isObjectId}. */
const isObjectId = vg.isObjectId();
/** `vg.isPort()` with default options. See {@link vg.isPort}. */
const isPort = vg.isPort();
/** `vg.isString()` with default options. See {@link vg.isString}. */
const isString = vg.isString();
/** `vg.isSWIFT()` with default options. See {@link vg.isSWIFT}. */
const isSWIFT = vg.isSWIFT();
/** `vg.isTime()` with default options. See {@link vg.isTime}. */
const isTime = vg.isTime();
/** `vg.isUndefined()` with default options. See {@link vg.isUndefined}. */
const isUndefined = vg.isUndefined();
/** `vg.isUppercase()` with default options. See {@link vg.isUppercase}. */
const isUppercase = vg.isUppercase();
/** `vg.isURL()` with default options. See {@link vg.isURL}. */
const isURL = vg.isURL();
/** `vg.isUUID()`: accepts a UUID of any version. See {@link vg.isUUID}. */
const isUUID = vg.isUUID();
/** `vg.isUUID(1)`: accepts only version 1 UUIDs. See {@link vg.isUUID}. */
const isUUID1 = vg.isUUID(1);
/** `vg.isUUID(2)`: accepts only version 2 UUIDs. See {@link vg.isUUID}. */
const isUUID2 = vg.isUUID(2);
/** `vg.isUUID(3)`: accepts only version 3 UUIDs. See {@link vg.isUUID}. */
const isUUID3 = vg.isUUID(3);
/** `vg.isUUID(4)`: accepts only version 4 UUIDs. See {@link vg.isUUID}. */
const isUUID4 = vg.isUUID(4);
/** `vg.isUUID(5)`: accepts only version 5 UUIDs. See {@link vg.isUUID}. */
const isUUID5 = vg.isUUID(5);
/** `vg.isUUID(6)`: accepts only version 6 UUIDs. See {@link vg.isUUID}. */
const isUUID6 = vg.isUUID(6);
/** `vg.isUUID(7)`: accepts only version 7 UUIDs. See {@link vg.isUUID}. */
const isUUID7 = vg.isUUID(7);
/** `vg.isUUID(8)`: accepts only version 8 UUIDs. See {@link vg.isUUID}. */
const isUUID8 = vg.isUUID(8);

/**
 * `vg.isArray(isAny, { coerce: true })`: returns an array unchanged and wraps
 * any other non-null value in a single-item array. See {@link vg.isArray}.
 */
const toArray = vg.isArray(isAny, { coerce: true });
/**
 * `vg.isBigint({ coerce: true })`: like {@link isBigint}, but converts
 * compatible input instead of rejecting it. See {@link vg.isBigint}.
 */
const toBigint = vg.isBigint({ coerce: true });
/**
 * `vg.isBoolean({ coerce: true })`: like {@link isBoolean}, but converts
 * compatible input instead of rejecting it. See {@link vg.isBoolean}.
 */
const toBoolean = vg.isBoolean({ coerce: true });
/**
 * `vg.isDate({ coerce: true })`: like {@link isDate}, but converts
 * compatible input instead of rejecting it. See {@link vg.isDate}.
 */
const toDate = vg.isDate({ coerce: true });
const toDateStringValidators = new Map();
/**
 * Converts a `Date`, a number (milliseconds since the epoch) or a date string
 * to a date string, using `vg.isDateString` with `coerce: true`. A `Date` or
 * number is written in local time.
 *
 * @param input - The value to convert.
 * @param options - Per-call execution options, plus `trim`, the most precise
 *   part to keep (default `'ms'`; `'day'` gives `2020-01-10`), and
 *   `separators`, whether to keep the `-`, `:` and `T` separators (default
 *   `true`; `false` gives the compact form, e.g. `20200110083000`).
 * @param ctx - An existing {@link Context} to nest this call under.
 * @returns The date string.
 * @throws {@link ValidationError} when the input is not a valid date.
 *
 * @example
 * ```ts
 * import { toDateString } from 'valgen';
 *
 * toDateString('2020-01-10T08:30:15.123'); // => '2020-01-10T08:30:15.123'
 * toDateString('2020-01-10T08:30:15', { trim: 'day' }); // => '2020-01-10'
 * toDateString('2020-01-10T08:30', { separators: false }); // => '20200110083000'
 * ```
 */
const toDateString = (
  input: Date | string | number,
  options?: ExecutionOptions & {
    trim?: vg.isDateString.Precision;
    separators?: boolean;
  },
  ctx?: Context,
) => {
  const precisionMax = options?.trim ?? 'ms';
  const separators = options?.separators ?? true;
  const cacheKey = precisionMax + '|' + separators;
  let validator = toDateStringValidators.get(cacheKey);
  if (!validator) {
    validator = vg.isDateString({
      coerce: true,
      precisionMax,
      trim: true,
      separators,
    });
    toDateStringValidators.set(cacheKey, validator);
  }
  return validator(input, options, ctx);
};
/**
 * `vg.isInteger({ coerce: true })`: like {@link isInteger}, but converts
 * compatible input instead of rejecting it. See {@link vg.isInteger}.
 */
const toInteger = vg.isInteger({ coerce: true });
/**
 * `vg.isNumber({ coerce: true })`: like {@link isNumber}, but converts
 * compatible input instead of rejecting it. See {@link vg.isNumber}.
 */
const toNumber = vg.isNumber({ coerce: true });
/**
 * `vg.isString({ coerce: true })`: like {@link isString}, but converts
 * compatible input instead of rejecting it. See {@link vg.isString}.
 */
const toString = vg.isString({ coerce: true });
/**
 * `vg.isTime({ coerce: true })`: like {@link isTime}, but converts
 * compatible input instead of rejecting it. See {@link vg.isTime}.
 */
const toTime = vg.isTime({ coerce: true });
export {
  isAlpha,
  isAlphanumeric,
  isAny,
  isArray,
  isAscii,
  isBase64,
  isBigint,
  isBoolean,
  isBtcAddress,
  isCreditCard,
  isDate,
  isDateString,
  isDecimal,
  isDefined,
  isEAN,
  isEmail,
  isEmpty,
  isETHAddress,
  isFQDN,
  isHex,
  isHexColor,
  isIBAN,
  isInstanceOf,
  isInteger,
  isIP,
  isIPRange,
  isISSN,
  isJWT,
  isLowercase,
  isMACAddress,
  isMobilePhone,
  isNotEmpty,
  isNotNull,
  isNotNullish,
  isNull,
  isNullish,
  isNumber,
  isObject,
  isObjectId,
  isPort,
  isString,
  isSWIFT,
  isTime,
  isUndefined,
  isUppercase,
  isURL,
  isUUID,
  isUUID1,
  isUUID2,
  isUUID3,
  isUUID4,
  isUUID5,
  isUUID6,
  isUUID7,
  isUUID8,
  toArray,
  toBigint,
  toBoolean,
  toDate,
  toDateString,
  toInteger,
  toNumber,
  toString,
  toTime,
  vg,
};
