[**valgen**](../README.md)

***

[valgen](../README.md) / ValidationOptions

# ValidationOptions

Options accepted by the [validator](../functions/validator.md) factory - as opposed to per-call
[ExecutionOptions](ExecutionOptions.md), these configure a rule's default behavior for
every call unless overridden.

Of the options a rule is built with (e.g. `vg.isObject(schema, { coerce: true })`),
only `coerce`, `onFail`, `label` and `maxErrors` reach the [Context](../classes/Context.md)
that the rule and its nested rules see. Every other key is the rule's own
setting.

## Extended by

- [`ExecutionOptions`](ExecutionOptions.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isAlpha/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isAlphanumeric/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isAscii/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isBase64/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isBtcAddress/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isCreditCard/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isDecimal/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isEAN/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isEmail/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isETHAddress/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isFQDN/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isHex/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isHexColor/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isIBAN/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isISSN/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isJWT/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isLowercase/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isMACAddress/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isMobilePhone/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isPassportNumber/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isPort/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isSWIFT/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isTime/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isUppercase/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isURL/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isUUID/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isVATNumber/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/matches/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isDefined/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isEmpty/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isNotEmpty/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isEqual/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isNotEqual/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isGt/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isGte/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isLt/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isLte/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isArray/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isBigint/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isBoolean/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isDate/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isDateString/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isEnum/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isInstanceOf/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isInteger/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isNull/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isNotNull/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isNullish/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isNotNullish/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isNumber/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isObject/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isRecord/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isString/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isTuple/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/isUndefined/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/allOf/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/exists/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/nullable/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/oneOf/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/optional/interfaces/Options.md)
- [`Options`](../valgen/namespaces/vg/namespaces/pipe/interfaces/Options.md)
- [`RequiredValidatorOptions`](../valgen/namespaces/vg/interfaces/RequiredValidatorOptions.md)

## Properties

<table>
<thead>
<tr>
<th align="left">Property</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="property-coerce"></a> `coerce?`

</td>
<td>

`boolean`

</td>
<td>

Enables coercion by default, for rules that support it. When not set,
the `coerce` of the call (or of an outer rule) applies, which is off
unless set there.

</td>
</tr>
<tr>
<td>

<a id="property-onfail"></a> `onFail?`

</td>
<td>

[`OnFailFunction`](../type-aliases/OnFailFunction.md)

</td>
<td>

Intercepts every failure this rule records.

</td>
</tr>
</tbody>
</table>
