[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isTime

# isTime()

```ts
function isTime(options?): Validator<string, string | Date, ExecutionOptions>;
```

Validates (and optionally coerces) a time-of-day value in `HH:mm`,
`HH:mm:ss`, or `HH:mm:ss.SSS` format, with or without separators. Not a
wrapper around `@browsery/validator` - it uses its own regex and checks
hour ≤ 23, minutes/seconds ≤ 59.

Accepted strings: two-digit hours and minutes (`HH:mm` or `HHmm`), then
optional two-digit seconds (`:ss` or `ss`), then an optional fraction of 1
to 3 digits (`.S` to `.SSS`). Each `:` is optional on its own, so
`12:3015` also passes, and the fraction may follow the minutes
(`12:30.5`). A one-digit hour, such as `9:30`, fails.

Coercion: the rule's own `coerce` option is used; when it is not set, the
`coerce` of the call is used (`options?.coerce ?? context.coerce`). With
coercion, a `Date` is converted to a `HH:mm:ss` string in local time (with
`.SSS` added when it has milliseconds), and a valid string is rewritten in
colon-separated form (the fraction is kept as given). Without coercion, a
`Date` input fails and a valid string is returned unchanged.

A pre-built instance with default options is exported as `isTime` from
`valgen`; it has no `coerce` option, so it coerces only when the call
passes `coerce: true`. `valgen` also exports `toTime`, which is
`vg.isTime({ coerce: true })`.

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

[`Options`](../namespaces/isTime/interfaces/Options.md)

</td>
<td>

Validation options. See the coercion rules above.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string` \| `Date`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated (and possibly coerced) time string.

## Throws

`Value must be a valid Time` when the input isn't a recognized
  time-of-day value.

## Example

```ts
import { isTime, toTime } from 'valgen';

isTime('12:30', { coerce: true }); // => '12:30'
isTime('1230', { coerce: true }); // => '12:30'
isTime('1230'); // => '1230' (returned unchanged without coerce)
isTime(new Date('2025-01-10T08:30:15'), { coerce: true }); // => '08:30:15'
isTime(new Date('2025-01-10T08:30:15')); // throws ValidationError: "Value must be a valid Time"
isTime('25:00'); // throws ValidationError: "Value must be a valid Time"

toTime('1230'); // => '12:30'
toTime(new Date('2025-01-10T08:30:15')); // => '08:30:15'
```
