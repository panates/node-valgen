[**valgen**](../../../../../../README.md)

***

[valgen](../../../../../../README.md) / [vg](../../../README.md) / [isURL](../README.md) / Options

# Options

Options for [isURL](../../../functions/isURL.md).

## Extends

- [`ValidationOptions`](../../../../../../interfaces/ValidationOptions.md)
- `IsURLOptions`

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

<a id="property-allow_fragments"></a> `allow_fragments?`

</td>
<td>

`boolean`

</td>
<td>

`true`

</td>
<td>

Allow a `#fragment`.

</td>
</tr>
<tr>
<td>

<a id="property-allow_protocol_relative_urls"></a> `allow_protocol_relative_urls?`

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
<td>

Allow `//example.com`-style URLs.

</td>
</tr>
<tr>
<td>

<a id="property-allow_query_components"></a> `allow_query_components?`

</td>
<td>

`boolean`

</td>
<td>

`true`

</td>
<td>

Allow a `?query=components` section.

</td>
</tr>
<tr>
<td>

<a id="property-allow_trailing_dot"></a> `allow_trailing_dot?`

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
<td>

Allow a trailing `.` after the domain.

</td>
</tr>
<tr>
<td>

<a id="property-allow_underscores"></a> `allow_underscores?`

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
<td>

Allow underscores in the host.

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

<a id="property-disallow_auth"></a> `disallow_auth?`

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
<td>

Reject `user:pass@host` credentials.

</td>
</tr>
<tr>
<td>

<a id="property-host_blacklist"></a> `host_blacklist?`

</td>
<td>

(`string` \| `RegExp`)[]

</td>
<td>

`false`

</td>
<td>

Reject these hosts.

</td>
</tr>
<tr>
<td>

<a id="property-host_whitelist"></a> `host_whitelist?`

</td>
<td>

(`string` \| `RegExp`)[]

</td>
<td>

`false`

</td>
<td>

Only accept these hosts.

</td>
</tr>
<tr>
<td>

<a id="property-max_allowed_length"></a> `max_allowed_length?`

</td>
<td>

`number` \| `false`

</td>
<td>

`2084`

</td>
<td>

Max URL length when `validate_length` is enabled.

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

<a id="property-protocols"></a> `protocols?`

</td>
<td>

`string`[]

</td>
<td>

`['http','https','ftp']`

</td>
<td>

Allowed protocols.

</td>
</tr>
<tr>
<td>

<a id="property-require_host"></a> `require_host?`

</td>
<td>

`boolean`

</td>
<td>

`true`

</td>
<td>

Require a host part.

</td>
</tr>
<tr>
<td>

<a id="property-require_port"></a> `require_port?`

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
<td>

Require an explicit port.

</td>
</tr>
<tr>
<td>

<a id="property-require_protocol"></a> `require_protocol?`

</td>
<td>

`boolean`

</td>
<td>

`false`

</td>
<td>

Require the protocol (`scheme://`) to be present.

</td>
</tr>
<tr>
<td>

<a id="property-require_tld"></a> `require_tld?`

</td>
<td>

`boolean`

</td>
<td>

`true`

</td>
<td>

Require a top-level domain.

</td>
</tr>
<tr>
<td>

<a id="property-require_valid_protocol"></a> `require_valid_protocol?`

</td>
<td>

`boolean`

</td>
<td>

`true`

</td>
<td>

Restrict to protocols in `protocols`.

</td>
</tr>
<tr>
<td>

<a id="property-validate_length"></a> `validate_length?`

</td>
<td>

`boolean`

</td>
<td>

`true`

</td>
<td>

Enforce the max length check.

</td>
</tr>
</tbody>
</table>
