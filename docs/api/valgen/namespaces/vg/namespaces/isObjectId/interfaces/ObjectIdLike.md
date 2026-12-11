[**valgen**](../../../../../../README.md)

***

[valgen](../../../../../../README.md) / [vg](../../../README.md) / [isObjectId](../README.md) / ObjectIdLike

# ObjectIdLike

An object exposing a MongoDB-style `toHexString()` method, accepted as input alongside plain hex strings and 12-byte `Uint8Array`s.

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

<a id="property-id"></a> `id`

</td>
<td>

`string` \| `Uint8Array`\<`ArrayBufferLike`\>

</td>
<td>

The raw id: a hex string or its bytes. Not read by [isObjectId](../../../functions/isObjectId.md).

</td>
</tr>
</tbody>
</table>

## Methods

### toHexString()

```ts
toHexString(): string;
```

Returns the 24-character hex form; [isObjectId](../../../functions/isObjectId.md) validates and returns this.

#### Returns

`string`
