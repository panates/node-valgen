[**valgen**](../../../../../../README.md)

***

[valgen](../../../../../../README.md) / [vg](../../../README.md) / [isEmail](../README.md) / Options

# Options

Options for [isEmail](../../../functions/isEmail.md).

## Extends

- [`ValidationOptions`](../../../../../../interfaces/ValidationOptions.md)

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

<a id="property-allowdisplayname"></a> `allowDisplayName?`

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

If set to `true`, the validator will also match `Display Name <email-address>`.

</td>
</tr>
<tr>
<td>

<a id="property-allowipdomain"></a> `allowIpDomain?`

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

If set to `true`, the validator will allow IP addresses in the host part.

</td>
</tr>
<tr>
<td>

<a id="property-blacklistedchars"></a> `blacklistedChars?`

</td>
<td>

`string`

</td>
<td>

```ts
undefined
```

</td>
<td>

If set to a string, then the validator will reject emails that include
 any of the characters in the string, in the name part. When unset, no
 character is blocked.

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

<a id="property-domainspecificvalidation"></a> `domainSpecificValidation?`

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

If set to `true`, some additional validation will be enabled,
e.g. disallowing certain syntactically valid email addresses that are rejected by GMail.

</td>
</tr>
<tr>
<td>

<a id="property-hostblacklist"></a> `hostBlacklist?`

</td>
<td>

`string`[]

</td>
<td>

```ts
undefined
```

</td>
<td>

If set to an array of strings and the part of the email after
 the `@` symbol matches one of the strings defined in it,
 the validation fails. When unset, no host is rejected.

</td>
</tr>
<tr>
<td>

<a id="property-hostwhitelist"></a> `hostWhitelist?`

</td>
<td>

`string`[]

</td>
<td>

```ts
undefined
```

</td>
<td>

If set to an array of strings and the part of the email after
the `@` symbol matches none of the strings defined in it,
the validation fails. When unset, any host is accepted.

</td>
</tr>
<tr>
<td>

<a id="property-ignoremaxlength"></a> `ignoreMaxLength?`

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

If set to `true`, the validator will not check for the standard max length of an email.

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
<tr>
<td>

<a id="property-requiredisplayname"></a> `requireDisplayName?`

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

If set to `true`, the validator will reject strings without the format `Display Name <email-address>`.

</td>
</tr>
<tr>
<td>

<a id="property-utf8localpart"></a> `utf8LocalPart?`

</td>
<td>

`boolean`

</td>
<td>

```ts
true
```

</td>
<td>

If set to `false`, the validator will not allow any non-English UTF8 character in email address' local part.

</td>
</tr>
</tbody>
</table>
