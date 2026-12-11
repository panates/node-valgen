[**valgen**](../../../README.md)

***

[valgen](../../../README.md) / vg

# vg

The rule factories, exported from the package root as the `vg` namespace.

Every rule is a factory: `vg.isEmail()` returns a validator, and a rule
that needs arguments takes them here (`vg.isGt(0)`, `vg.isEnum(['a', 'b'])`).
Rules that need no arguments are also exported pre-built from the package
root, under the same name (`import { isEmail } from 'valgen'`).

## Example

```ts
import { isEmail, vg } from 'valgen';

const user = vg.isObject({
  email: isEmail,
  age: vg.optional(vg.isGt(0)),
});
user({ email: 'a@b.com' }); // => { email: 'a@b.com' }
```

## Namespaces

- [allOf](namespaces/allOf/README.md)
- [exists](namespaces/exists/README.md)
- [isAlpha](namespaces/isAlpha/README.md)
- [isAlphanumeric](namespaces/isAlphanumeric/README.md)
- [isArray](namespaces/isArray/README.md)
- [isAscii](namespaces/isAscii/README.md)
- [isBase64](namespaces/isBase64/README.md)
- [isBigint](namespaces/isBigint/README.md)
- [isBoolean](namespaces/isBoolean/README.md)
- [isBtcAddress](namespaces/isBtcAddress/README.md)
- [isCreditCard](namespaces/isCreditCard/README.md)
- [isDate](namespaces/isDate/README.md)
- [isDateString](namespaces/isDateString/README.md)
- [isDecimal](namespaces/isDecimal/README.md)
- [isDefined](namespaces/isDefined/README.md)
- [isEAN](namespaces/isEAN/README.md)
- [isEmail](namespaces/isEmail/README.md)
- [isEmpty](namespaces/isEmpty/README.md)
- [isEnum](namespaces/isEnum/README.md)
- [isEqual](namespaces/isEqual/README.md)
- [isETHAddress](namespaces/isETHAddress/README.md)
- [isFQDN](namespaces/isFQDN/README.md)
- [isGt](namespaces/isGt/README.md)
- [isGte](namespaces/isGte/README.md)
- [isHash](namespaces/isHash/README.md)
- [isHex](namespaces/isHex/README.md)
- [isHexColor](namespaces/isHexColor/README.md)
- [isIBAN](namespaces/isIBAN/README.md)
- [isInstanceOf](namespaces/isInstanceOf/README.md)
- [isInteger](namespaces/isInteger/README.md)
- [isIP](namespaces/isIP/README.md)
- [isIPRange](namespaces/isIPRange/README.md)
- [isISSN](namespaces/isISSN/README.md)
- [isJWT](namespaces/isJWT/README.md)
- [isLowercase](namespaces/isLowercase/README.md)
- [isLt](namespaces/isLt/README.md)
- [isLte](namespaces/isLte/README.md)
- [isMACAddress](namespaces/isMACAddress/README.md)
- [isMobilePhone](namespaces/isMobilePhone/README.md)
- [isNotEmpty](namespaces/isNotEmpty/README.md)
- [isNotEqual](namespaces/isNotEqual/README.md)
- [isNotNull](namespaces/isNotNull/README.md)
- [isNotNullish](namespaces/isNotNullish/README.md)
- [isNull](namespaces/isNull/README.md)
- [isNullish](namespaces/isNullish/README.md)
- [isNumber](namespaces/isNumber/README.md)
- [isObject](namespaces/isObject/README.md)
- [isObjectId](namespaces/isObjectId/README.md)
- [isPassportNumber](namespaces/isPassportNumber/README.md)
- [isPort](namespaces/isPort/README.md)
- [isRecord](namespaces/isRecord/README.md)
- [isString](namespaces/isString/README.md)
- [isSWIFT](namespaces/isSWIFT/README.md)
- [isTime](namespaces/isTime/README.md)
- [isTuple](namespaces/isTuple/README.md)
- [isUndefined](namespaces/isUndefined/README.md)
- [isUppercase](namespaces/isUppercase/README.md)
- [isURL](namespaces/isURL/README.md)
- [isUUID](namespaces/isUUID/README.md)
- [isVATNumber](namespaces/isVATNumber/README.md)
- [matches](namespaces/matches/README.md)
- [nullable](namespaces/nullable/README.md)
- [oneOf](namespaces/oneOf/README.md)
- [optional](namespaces/optional/README.md)
- [pipe](namespaces/pipe/README.md)
- [range](namespaces/range/README.md)

## Interfaces

- [RequiredValidatorOptions](interfaces/RequiredValidatorOptions.md)

## Type Aliases

- [DiscriminatorRecord](type-aliases/DiscriminatorRecord.md)
- [ExtractLengthInput](type-aliases/ExtractLengthInput.md)

## Functions

- [allOf](functions/allOf.md)
- [exists](functions/exists.md)
- [fixed](functions/fixed.md)
- [getLength](functions/getLength.md)
- [isAlpha](functions/isAlpha.md)
- [isAlphanumeric](functions/isAlphanumeric.md)
- [isAny](functions/isAny.md)
- [isArray](functions/isArray.md)
- [isAscii](functions/isAscii.md)
- [isBase64](functions/isBase64.md)
- [isBigint](functions/isBigint.md)
- [isBoolean](functions/isBoolean.md)
- [isBtcAddress](functions/isBtcAddress.md)
- [isCreditCard](functions/isCreditCard.md)
- [isDate](functions/isDate.md)
- [isDateString](functions/isDateString.md)
- [isDecimal](functions/isDecimal.md)
- [isDefined](functions/isDefined.md)
- [isEAN](functions/isEAN.md)
- [isEmail](functions/isEmail.md)
- [isEmpty](functions/isEmpty.md)
- [isEnum](functions/isEnum.md)
- [isEqual](functions/isEqual.md)
- [isETHAddress](functions/isETHAddress.md)
- [isFQDN](functions/isFQDN.md)
- [isGt](functions/isGt.md)
- [isGte](functions/isGte.md)
- [isHash](functions/isHash.md)
- [isHex](functions/isHex.md)
- [isHexColor](functions/isHexColor.md)
- [isIBAN](functions/isIBAN.md)
- [isInstanceOf](functions/isInstanceOf.md)
- [isInteger](functions/isInteger.md)
- [isIP](functions/isIP.md)
- [isIPRange](functions/isIPRange.md)
- [isISSN](functions/isISSN.md)
- [isJWT](functions/isJWT.md)
- [isLowercase](functions/isLowercase.md)
- [isLt](functions/isLt.md)
- [isLte](functions/isLte.md)
- [isMACAddress](functions/isMACAddress.md)
- [isMobilePhone](functions/isMobilePhone.md)
- [isNotEmpty](functions/isNotEmpty.md)
- [isNotEqual](functions/isNotEqual.md)
- [isNotNull](functions/isNotNull.md)
- [isNotNullish](functions/isNotNullish.md)
- [isNull](functions/isNull.md)
- [isNullish](functions/isNullish.md)
- [isNumber](functions/isNumber.md)
- [isObject](functions/isObject.md)
- [isObjectId](functions/isObjectId.md)
- [isPassportNumber](functions/isPassportNumber.md)
- [isPort](functions/isPort.md)
- [isRecord](functions/isRecord.md)
- [isString](functions/isString.md)
- [isSWIFT](functions/isSWIFT.md)
- [isTime](functions/isTime.md)
- [isTuple](functions/isTuple.md)
- [isUndefined](functions/isUndefined.md)
- [isUppercase](functions/isUppercase.md)
- [isURL](functions/isURL.md)
- [isUUID](functions/isUUID.md)
- [isVATNumber](functions/isVATNumber.md)
- [lengthMax](functions/lengthMax.md)
- [lengthMin](functions/lengthMin.md)
- [matches](functions/matches.md)
- [nullable](functions/nullable.md)
- [oneOf](functions/oneOf.md)
- [optional](functions/optional.md)
- [pipe](functions/pipe.md)
- [range](functions/range.md)
- [required](functions/required.md)
- [stringReplace](functions/stringReplace.md)
- [stringSplit](functions/stringSplit.md)
- [trim](functions/trim.md)
- [trimEnd](functions/trimEnd.md)
- [trimStart](functions/trimStart.md)
