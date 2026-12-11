[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / oneOf

# oneOf()

```ts
function oneOf(rules, options?): Validator<any, any, ExecutionOptions>;
```

Tries a list of rules against the input in order and returns the result of
the first one that passes.

There is no pre-built instance; call `vg.oneOf(...)`.

Each entry is either a plain [Validator](../../../../interfaces/Validator.md), or a
`[Validator, discriminatorRecord]` tuple. For a plain entry, `oneOf` calls
it directly; if it throws or fails, it moves on to the next entry
(short-circuits on the first *success*, not the first failure). For a
`[validator, discriminator]` tuple, `input` must be an object: `oneOf`
first runs each rule in `discriminator` against the matching property of
`input` (e.g. `discriminator.kind(input.kind)`); only if every
discriminator key passes does it go on to run the tuple's main `validator`
against the whole `input`. If any discriminator key fails (or `input`
isn't an object), that entry is skipped entirely - the main validator
never runs - and `oneOf` moves to the next candidate. This lets you
dispatch between differently-shaped objects using a cheap "tag" check
(e.g. a `kind` field) instead of trying and catching a full shape
validation for each candidate. An unexpected exception thrown by a
discriminator or a rule (as opposed to a normal validation failure) is
caught and treated the same as a failure.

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

`rules`

</td>
<td>

( \| [`Validator`](../../../../interfaces/Validator.md)\<`any`, `any`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\> \| \[[`Validator`](../../../../interfaces/Validator.md)\<`any`, `any`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>, [`DiscriminatorRecord`](../type-aliases/DiscriminatorRecord.md)\])[]

</td>
<td>

The candidates to try, in order: either a plain validator,
  or a `[validator, discriminator]` tuple.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/oneOf/interfaces/Options.md)

</td>
<td>

Shared validation options (`coerce`, `onFail`); `oneOf`
  has no options of its own.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`any`, `any`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

A validator that returns the first candidate's result to pass.

## Throws

[ValidationError](../../../../classes/ValidationError.md) when no entry passes, reporting the last
  failure message a candidate recorded (a normal validation message, or an
  unexpected exception's message) directly - since it can only report a
  single message anyway, the actual reason is more useful than a vague
  "didn't match". The generic `Value didn't match one of required rules`
  message is only used when no candidate recorded one: an empty `rules`
  array, or only tuple entries skipped because `input` isn't an object.

## Example

```ts
import { isNull, isNumber, isObject, isString, vg } from 'valgen';

// simple form: first rule that passes wins
const simple = vg.oneOf([isNull, isNumber]);
simple(6); // => 6
simple('x'); // throws: "Value must be a number" (the last candidate's own error, reported directly)

// discriminated form: pick the object shape based on `kind`
const pet = vg.oneOf([
  isString,
  [isObject, { kind: vg.isEqual('dog') }],
  [isObject, { kind: vg.isEqual('cat') }],
  vg.isEqual(5),
]);
pet({ kind: 'cat', name: 'Molly' }); // => { kind: 'cat', name: 'Molly' }

// when no entry passes, the last candidate's message is reported
const shape = vg.oneOf([
  [isObject, { kind: vg.isEqual('dog') }],
  [isObject, { kind: vg.isEqual('cat') }],
]);
shape({ kind: 'bird' }); // throws: 'Value must be equal to "cat"'
```
