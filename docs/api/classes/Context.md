[**valgen**](../README.md)

***

[valgen](../README.md) / Context

# Context

Carries execution options and accumulated failures through a single
validation run, including across nested validator calls.

A root `Context` is created once for a top-level `validator(...)` call;
nested rules (properties of an `isObject` schema, items of an `isArray`,
steps of a `pipe`, ...) share it via [Context.extend](#extend), so failures
from anywhere in the run accumulate into the same `errors` array and are
thrown together as a single [ValidationError](ValidationError.md).

## Implements

- [`ExecutionOptions`](../interfaces/ExecutionOptions.md)

## Indexable

```ts
[key: string]: any
```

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

<a id="property-circmap"></a> `circMap?`

</td>
<td>

`Map`\<`object`, `object`\>

</td>
<td>

`undefined`

</td>
<td>

Objects already being converted in this run, kept by `isObject` when `detectCircular` is on.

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

Enables coercion for rules that support it.

</td>
</tr>
<tr>
<td>

<a id="property-context"></a> `context?`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

A human-readable name for the object/schema the current value belongs to.

</td>
</tr>
<tr>
<td>

<a id="property-errors"></a> `errors`

</td>
<td>

[`ErrorIssue`](../interfaces/ErrorIssue.md)[]

</td>
<td>

`[]`

</td>
<td>

Issues recorded so far during this validation run (shared across nested contexts).

</td>
</tr>
<tr>
<td>

<a id="property-index"></a> `index?`

</td>
<td>

`number`

</td>
<td>

`undefined`

</td>
<td>

The index of the item currently being validated, when nested inside an array/tuple.

</td>
</tr>
<tr>
<td>

<a id="property-isroot"></a> `isRoot`

</td>
<td>

`boolean`

</td>
<td>

`true`

</td>
<td>

`true` for the context created at the top-level call; `false` for every context produced by [Context.extend](#extend).

</td>
</tr>
<tr>
<td>

<a id="property-label"></a> `label?`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

A human-readable label for the current value, used to resolve `{{label}}` in message templates.

</td>
</tr>
<tr>
<td>

<a id="property-maxerrors"></a> `maxErrors?`

</td>
<td>

`number`

</td>
<td>

`undefined`

</td>
<td>

Stops collecting further issues (and throws immediately) once this many have been recorded.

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

`undefined`

</td>
<td>

Intercepts every failure recorded through this context.

</td>
</tr>
<tr>
<td>

<a id="property-property"></a> `property?`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

The name of the property currently being validated, when nested inside an object schema.

</td>
</tr>
<tr>
<td>

<a id="property-root"></a> `root?`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

An identifying name for the root value being validated (e.g. a schema's class name), set once and inherited by every nested context.

</td>
</tr>
<tr>
<td>

<a id="property-scope"></a> `scope?`

</td>
<td>

`object`

</td>
<td>

`undefined`

</td>
<td>

The object a nested property/item belongs to - used by rules like `exists` to look up property descriptors.

</td>
</tr>
</tbody>
</table>

## Accessors

### location

#### Get Signature

```ts
get location(): string | undefined;
```

A dotted/bracketed path to the value currently being validated, e.g. `"user.address"` or `"items[0]"`.

##### Returns

`string` \| `undefined`

#### Set Signature

```ts
set location(value): void;
```

##### Parameters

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

`value`

</td>
<td>

`string` \| `undefined`

</td>
</tr>
</tbody>
</table>

##### Returns

`void`

## Methods

### extend()

```ts
extend(options?): Context;
```

Creates a child context for a nested validator call: a copy of this
context's fields (sharing the same `errors` array), with `options`
applied on top where given.

The child is a snapshot: a field changed on this context after the child
was made does not reach the child. Custom options (keys outside the
`Context` fields) are carried over when they were passed as options to
the root call or to `extend()`.

Nested rules (an object schema's properties, an array's items, a pipe's
steps, ...) should reuse the *same* extended context across every call
within one loop rather than calling `extend()` per call, and should
prefer the 3-argument form `nestedRule(input, undefined, context)` so
the validator wrapper doesn't extend the context a second time.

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

`options?`

</td>
<td>

[`ExecutionOptions`](../interfaces/ExecutionOptions.md)

</td>
<td>

Fields to override on the child context; `undefined`
  values are skipped so the parent's value is kept.

</td>
</tr>
</tbody>
</table>

#### Returns

`Context`

A new `Context` with `isRoot: false`.

***

### fail()

```ts
fail(
   rule, 
   message, 
   value, 
   details?
): void;
```

Records a validation failure as an [ErrorIssue](../interfaces/ErrorIssue.md).

Runs the context's `onFail` interceptor first, if set: it sees the
message with its placeholders unresolved, and a falsy return discards
the issue. Then resolves `{{key}}` / `{{key|fallback}}` placeholders in
the resulting message against the issue's own fields (`{{label}}` falls
back to this context's `location`/`property` in backticks, then to
`Value`), and appends the issue to `errors`. Throws immediately once
`errors.length` reaches `maxErrors`; otherwise the root call throws a
single [ValidationError](ValidationError.md) once the whole run completes.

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

`rule`

</td>
<td>

[`Validator`](../interfaces/Validator.md)

</td>
<td>

The validator reporting the failure; its `id` is recorded on the issue.

</td>
</tr>
<tr>
<td>

`message`

</td>
<td>

`string` \| `Error`

</td>
<td>

The failure message, or an `Error` whose `.message` is
  used instead. May contain `{{key}}`/`{{key|fallback}}` placeholders.

</td>
</tr>
<tr>
<td>

`value`

</td>
<td>

`any`

</td>
<td>

The offending value.

</td>
</tr>
<tr>
<td>

`details?`

</td>
<td>

`Record`\<`string`, `any`\>

</td>
<td>

Additional fields to merge onto the recorded issue.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`
