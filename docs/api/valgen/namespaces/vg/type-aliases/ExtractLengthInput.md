[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / ExtractLengthInput

# ExtractLengthInput

```ts
type ExtractLengthInput = 
  | string
  | any[]
  | ArrayBuffer
  | {
  length: number;
}
  | {
  size: number;
};
```

The input types [getLength](../functions/getLength.md) accepts: a string, an array, an
`ArrayBuffer`, or any object with a numeric `length` or `size` property
(such as `Set` and `Map`).
