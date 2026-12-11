[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isDateString

# isDateString()

```ts
function isDateString(options?): Validator<string, string | number | Date, ExecutionOptions>;
```

Validates that the value is (or, with `coerce: true`, can be normalized
into) a date-formatted string within a `[precisionMin, precisionMax]`
range. Accepts ISO-8601-like strings as well as `Date`/`number` values.

Accepted strings:
- `YYYY`, `YYYY-MM`, `YYYY-MM-DD`, then optionally a `T` or a space and
  `HH:mm`, `HH:mm:ss` or `HH:mm:ss.SSSSSS` (up to 6 fraction digits). An
  hour without minutes (`'2020-01-10T08'`) is rejected. `24:00` (the end
  of the day, as ISO 8601 allows) is accepted and returned as given.
- The compact form `YYYYMMDDHHmmss` (4 to 14 digits, e.g. `20201101`),
  optionally followed by `.` and up to 6 fraction digits. Its parts must
  form a real date and time (no month `13`, no hour `99`).
- A time zone of `Z`, `±HH` or `±HH:MM` (compact form: `Z`, `±HH` or `±HHMM`),
  with an offset hour from `00` to `14`; `+15:00` is rejected.

The default `precisionMin` is `'minutes'`, so a date-only string fails
unless `precisionMin` is set lower. A `precisionMin` above `precisionMax`
is lowered to `precisionMax` (the error message then names the lowered
value).

A pre-built instance with default options is exported as `isDateString`
from `valgen`.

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

[`Options`](../namespaces/isDateString/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string` \| `number` \| `Date`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The input unchanged when valid (a `Date` or `number` input stays
  a `Date` or `number`), or, with `coerce: true`, the normalized/trimmed
  date string.

## Throws

`Minimum date precision should be <precisionMin>` if the parsed
  precision is below `precisionMin`.

## Throws

`Maximum date precision should be <precisionMax>` if the parsed
  precision is above `precisionMax` (and the input wasn't already a `Date`).

## Throws

`Value "<input>" is not a valid date string` if the input can't
  be parsed as a date at all.

## Example

```ts
import { isDateString, vg } from 'valgen';

isDateString('2020-01-10T08:30:15Z'); // => '2020-01-10T08:30:15Z'
vg.isDateString({ precisionMin: 'day' })('2020-11-01'); // => '2020-11-01'
vg.isDateString({ coerce: true, trim: true, precisionMax: 'day' })('2020-11-01T00:00:00+03:00');
// => '2020-11-01'
vg.isDateString({ precisionMin: 'day' })('20201101'); // => '20201101'
isDateString('2020-01-10 08:30', { coerce: true }); // => '2020-01-10T08:30:00'
isDateString('2020-01-10');
// throws: 'Minimum date precision should be minutes'
isDateString('2020-01-10T08');
// throws: 'Value "2020-01-10T08" is not a valid date string'
vg.isDateString({ precisionMin: 'seconds', precisionMax: 'day' })('2020-01');
// throws: 'Minimum date precision should be day'
```
