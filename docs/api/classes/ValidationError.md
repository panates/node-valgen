[**valgen**](../README.md)

***

[valgen](../README.md) / ValidationError

# ValidationError

Thrown by a [Validator](../interfaces/Validator.md) when validation fails at the root call (as
opposed to `.silent()`, which returns a `{ errors }` result instead).

Carries every [ErrorIssue](../interfaces/ErrorIssue.md) recorded during the run, not just the
first one - inspect `issues` for the full list of failures, e.g. every
failing property of an `isObject` schema.

## Extends

- `Error`

## Constructors

### Constructor

```ts
new ValidationError(issues): ValidationError;
```

Creates the error from the issues a validation run recorded.

#### Parameters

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

`issues`

</td>
<td>

[`ErrorIssue`](../interfaces/ErrorIssue.md)[]

</td>
<td>

The recorded issues. The error's own `message` (and
  optional `\n  at <location>` suffix) is derived from `issues[0]`.

</td>
</tr>
</tbody>
</table>

#### Returns

`ValidationError`

#### Overrides

`Error.constructor`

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

<a id="property-cause"></a> `cause?`

</td>
<td>

`unknown`

</td>
<td>

`undefined`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="property-issues"></a> `issues`

</td>
<td>

[`ErrorIssue`](../interfaces/ErrorIssue.md)[]

</td>
<td>

`[]`

</td>
<td>

Every issue recorded during this validation run, in the order they occurred.

</td>
</tr>
<tr>
<td>

<a id="property-message"></a> `message`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="property-name"></a> `name`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="property-stack"></a> `stack?`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

## Methods

### isError()

```ts
static isError(error): error is Error;
```

Indicates whether the argument provided is a built-in Error instance or not.

#### Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`error`

</td>
<td>

`unknown`

</td>
</tr>
</tbody>
</table>

#### Returns

`error is Error`

#### Inherited from

`Error.isError`
