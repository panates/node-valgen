/**
 * Deletes the properties whose value is `undefined` from an object, in place.
 * @param obj - The object to clean. A non-object is returned as it is.
 * @param recursive - Also clean nested objects.
 * @returns `obj` itself.
 */
export function omitUndefined<T>(obj: T, recursive?: boolean): T {
  if (!(obj && typeof obj === 'object')) return obj;
  for (const k of Object.keys(obj)) {
    if (obj[k] === undefined) delete obj[k];
    else if (recursive && typeof obj[k] === 'object') omitUndefined(obj[k]);
  }
  return obj;
}
