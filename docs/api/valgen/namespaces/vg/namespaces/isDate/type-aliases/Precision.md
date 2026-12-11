[**valgen**](../../../../../../README.md)

***

[valgen](../../../../../../README.md) / [vg](../../../README.md) / [isDate](../README.md) / Precision

# Precision

```ts
type Precision = 
  | "year"
  | "yr"
  | "month"
  | "mo"
  | "day"
  | "d"
  | "hours"
  | "hr"
  | "minutes"
  | "min"
  | "seconds"
  | "sec"
  | "milliseconds"
  | "ms"
  | "tz";
```

A date/time precision, from `year` down to `milliseconds`, plus `tz` (time zone). Short and long names are equal (`'min'` is `'minutes'`).
