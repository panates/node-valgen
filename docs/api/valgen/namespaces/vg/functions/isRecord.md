[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isRecord

# isRecord()

```ts
function isRecord<TKeys, TValues>(
   keyRule, 
   valueRule, 
   options?
): Validator<Record<TKeys, TValues>, Record<TKeys, TValues>, ExecutionOptions>;
```

Validates any non-null object (arrays included) as a "dictionary": every
key must satisfy
`keyRule` and every value must satisfy `valueRule`. With `coerce: true`,
both keys and values may be coerced by their respective rules.

A value failure is recorded with `property` set to the key and `location`
set to `<parent location>.<key>`, or to `<key>` when there is no parent
location.

An `onFail` is called for key failures too. It sees the message of the key
rule; `<key> is not a valid key. ` is put before the message it returns.

There is no pre-built instance; call `vg.isRecord(...)`.

## Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-tkeys"></a> `TKeys` *extends* `string` \| `number` \| `symbol`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-tvalues"></a> `TValues`

</td>
</tr>
</tbody>
</table>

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

`keyRule`

</td>
<td>

[`Validator`](../../../../interfaces/Validator.md)\<`TKeys`\>

</td>
<td>

Rule every own key of the input is validated against.

</td>
</tr>
<tr>
<td>

`valueRule`

</td>
<td>

[`Validator`](../../../../interfaces/Validator.md)\<`TValues`\>

</td>
<td>

Rule every value of the input is validated against.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isRecord/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`Record`\<`TKeys`, `TValues`\>, `Record`\<`TKeys`, `TValues`\>, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

An object with the validated (and possibly coerced) keys and values.

## Throws

`Value must be an object` if the input is `null`, `undefined`, or
  not an object.

## Throws

`<key> is not a valid key. <underlying message>` if a key fails
  `keyRule`.

## Example

```ts
import { isAny, isNumber, isString, vg } from 'valgen';

const validate = vg.isRecord(isString, isAny);
validate(null as any); // throws ValidationError: 'Value must be an object'

vg.isRecord(isString, isString)({ a: 1 as any, b: true as any }, { coerce: true });
// => { a: '1', b: 'true' }

vg.isRecord(vg.isEnum(['a', 'b']), isAny)({ a: 1, c: 2 });
// throws: 'c is not a valid key. Value must be one of enumeration member'
vg.isObject({ m: vg.isRecord(isString, isNumber) })({ m: { a: 1, b: 'x' } });
// throws: 'Value must be a number' (issue location: 'm.b', property: 'b')
```
