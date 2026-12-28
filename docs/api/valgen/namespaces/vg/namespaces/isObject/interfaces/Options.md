[**valgen**](../../../../../../README.md)

***

[valgen](../../../../../../README.md) / [vg](../../../README.md) / [isObject](../README.md) / Options

# Options\<T\>

Options for [isObject](../../../functions/isObject.md).

## Extends

- [`ValidationOptions`](../../../../../../interfaces/ValidationOptions.md)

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

<a id="type-parameter-t"></a> `T`

</td>
</tr>
</tbody>
</table>

## Properties

<table>
<thead>
<tr>
<th align="left">Property</th>
<th align="left">Type</th>
<th align="left">Default value</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="property-additionalfields"></a> `additionalFields?`

</td>
<td>

 \| `boolean` \| [`Validator`](../../../../../../interfaces/Validator.md)\<`any`, `any`, [`ExecutionOptions`](../../../../../../interfaces/ExecutionOptions.md)\> \| `"error"`

</td>
<td>

`true` if `schema` is omitted entirely; otherwise `false`

</td>
<td>

Controls properties not declared in `schema`: `true` passes them through (their keys lower-cased when `caseInSensitive` is set), `false` silently drops them, a `Validator` applies that rule to each of them, and `'error'` fails when any of them has a value other than `undefined`.

</td>
</tr>
<tr>
<td>

<a id="property-caseinsensitive"></a> `caseInSensitive?`

</td>
<td>

`boolean`

</td>
<td>

```ts
false
```

</td>
<td>

Matches input property names to schema keys case-insensitively; on a case-insensitive duplicate (e.g. both `name` and `Name` present), only the first-encountered key is used.

</td>
</tr>
<tr>
<td>

<a id="property-coerce"></a> `coerce?`

</td>
<td>

`boolean`

</td>
<td>

`undefined`

</td>
<td>

Enables coercion by default, for rules that support it. When not set,
the `coerce` of the call (or of an outer rule) applies, which is off
unless set there.

</td>
</tr>
<tr>
<td>

<a id="property-ctor"></a> `ctor?`

</td>
<td>

[`Type`](../../../../../../interfaces/Type.md)\<`T`\>

</td>
<td>

`undefined`

</td>
<td>

Sets the prototype of the output object to `ctor.prototype` (`instanceof ctor` becomes `true`); may also define static `[preValidation]`/`[postValidation]` hooks invoked before/after this rule's own logic.

</td>
</tr>
<tr>
<td>

<a id="property-detectcircular"></a> `detectCircular?`

</td>
<td>

`boolean`

</td>
<td>

```ts
false
```

</td>
<td>

Tracks input objects already being converted (per root validation call) and returns the same (in-progress) output object instead of recursing infinitely when a cycle is found. An object met again after it was converted gives the same output for the same rule; a different rule validates it itself.

</td>
</tr>
<tr>
<td>

<a id="property-name"></a> `name?`

</td>
<td>

`string`

</td>
<td>

`ctor?.name`

</td>
<td>

Used as the error `context` label for this object (e.g. a class name).

</td>
</tr>
<tr>
<td>

<a id="property-onfail"></a> `onFail?`

</td>
<td>

[`OnFailFunction`](../../../../../../type-aliases/OnFailFunction.md)

</td>
<td>

`undefined`

</td>
<td>

Intercepts every failure this rule records.

</td>
</tr>
</tbody>
</table>
