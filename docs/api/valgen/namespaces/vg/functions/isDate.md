[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isDate

# isDate()

```ts
function isDate(options?): Validator<Date, string | number | Date, ExecutionOptions>;
```

Validates that the value is a `Date` instance, with an optional
precision-trimming step. With `coerce: true`, also accepts a `number`
(epoch milliseconds) or a date-like `string` and converts it to a `Date`.
Without `coerce`, a date *string* is rejected even if well-formed ISO
8601 - only actual `Date` instances validate by default.

Strings accepted with `coerce: true`:
- `YYYY`, `YYYY-MM`, `YYYY-MM-DD`, then optionally a `T` or a space and
  `HH:mm`, `HH:mm:ss` or `HH:mm:ss.SSSSSS` (up to 6 fraction digits). Missing
  parts default to the first month, the first day and `00` for the time.
  An hour without minutes (`'2020-01-10T08'`) is rejected. `24:00` is
  read as midnight at the end of that day, as ISO 8601 allows.
- The compact form `YYYYMMDDHHmmss` (4 to 14 digits), optionally followed
  by `.` and up to 6 fraction digits. Its parts must form a real date and
  time (no month `13`, no hour `99`).
- A time zone of `Z` or `±HH:MM` (compact form: `Z` or `±HHMM`), with an offset
  from `-14:00` to `+14:00`. An offset of only `±HH` is rejected.
- A string without a time zone, a date-only one included, is read as
  local time.

A pre-built instance with default options is exported as `isDate` from
`valgen`.

## Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isDate/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`Date`, `string` \| `number` \| `Date`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated `Date` instance, with fields below `trim`'s
  precision zeroed out when `trim` is given.

## Throws

`Value is not valid date` if the input isn't (or can't be coerced
  into) a valid `Date`.

## Example

```ts
import { isDate, vg } from 'valgen';

isDate(new Date(1)); // => new Date(1)
isDate('2020-01-10T08:30:15Z', { coerce: true });
// => new Date('2020-01-10T08:30:15Z')
vg.isDate({ trim: 'day', coerce: true })('2020-05-10T08:30:15.123');
// => new Date('2020-05-10T00:00:00')
isDate('2020-01-10', { coerce: true }); // => new Date(2020, 0, 10) (local time)
isDate('20200110083015+0300', { coerce: true });
// => new Date('2020-01-10T08:30:15+03:00')
isDate('2020-01-10'); // throws: 'Value is not valid date' (a string needs coerce)
isDate('2020-01-10T08:30+15:00', { coerce: true });
// throws: 'Value is not valid date' (offset out of range)
```
