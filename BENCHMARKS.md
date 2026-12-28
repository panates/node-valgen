# Benchmarks

Generated 2026-12-28T16:43:01.453Z - Node v24.15.0.

| Name | Ops/sec | Mean time (µs) | Heap/op (KB) | RSS/op (KB) | Samples |
| :--- | ---: | ---: | ---: | ---: | ---: |
| allOf - 1 rule - valid (pass) | 37,245,691 (±0.31%) | 0.03 | 0.00 | 0.00 | 27,944,583 |
| allOf - 2 rules - valid (pass) | 31,344,047 (±1.65%) | 0.03 | 0.00 | 0.00 | 23,532,840 |
| allOf - 3 rules - valid (pass) | 27,230,705 (±0.25%) | 0.04 | 0.00 | 0.00 | 20,442,542 |
| allOf - 3 rules - invalid, fails 1st rule (throws) | 578,630 (±0.59%) | 1.73 | 0.01 | 0.00 | 437,034 |
| allOf - 3 rules - invalid, fails last rule (throws) | 608,879 (±2.76%) | 1.64 | 0.02 | 0.00 | 460,226 |
| allOf - 3 rules - invalid, fails last rule (.silent()) | 12,328,158 (±0.43%) | 0.08 | 0.00 | 0.00 | 9,257,256 |
| exists - key present with a value (pass) | 20,580,194 (±1.51%) | 0.05 | 0.00 | 0.00 | 15,445,860 |
| exists - key present but undefined (pass) | 17,681,494 (±0.04%) | 0.06 | 0.00 | 0.00 | 13,269,820 |
| exists - key missing entirely (throws) | 526,804 (±0.65%) | 1.90 | 0.03 | 0.00 | 396,579 |
| fixed - any input (always passes) | 113,040,397 (±0.60%) | 0.01 | 0.00 | 0.00 | 84,830,321 |
| getLength - string (pass) | 73,088,421 (±0.53%) | 0.01 | 0.00 | 0.00 | 54,864,780 |
| getLength - array (pass) | 98,264,433 (±0.51%) | 0.01 | 0.00 | 0.00 | 73,733,002 |
| getLength - Set (pass) | 79,872,234 (±0.45%) | 0.01 | 0.00 | 0.00 | 59,938,035 |
| getLength - unsupported type (throws) | 626,196 (±0.34%) | 1.60 | 0.01 | 0.00 | 471,972 |
| isAlpha - valid input (pass) | 40,589,188 (±0.31%) | 0.02 | 0.00 | 0.00 | 30,459,150 |
| isAlpha - invalid input (throws) | 606,232 (±0.25%) | 1.65 | 0.00 | 0.00 | 456,630 |
| isAlpha - invalid input (.silent()) | 14,522,176 (±0.59%) | 0.07 | 0.00 | 0.00 | 10,918,560 |
| isAlphanumeric - valid input (pass) | 40,334,427 (±0.17%) | 0.02 | 0.00 | 0.00 | 30,270,266 |
| isAlphanumeric - invalid input (throws) | 606,178 (±1.71%) | 1.65 | 0.04 | 0.00 | 456,454 |
| isAlphanumeric - invalid input (.silent()) | 14,466,644 (±0.07%) | 0.07 | 0.00 | 0.00 | 10,859,941 |
| isAny - any input (always passes) | 107,739,613 (±0.17%) | 0.01 | 0.00 | 0.00 | 80,875,751 |
| isArray(20 items) - all valid (pass) | 5,658,378 (±0.44%) | 0.18 | 0.01 | 0.00 | 4,249,440 |
| isArray(20 items) - one invalid item (throws) | 511,647 (±0.20%) | 1.95 | 0.01 | 0.00 | 386,070 |
| isArray(20 items) - one invalid item (.silent()) | 3,230,572 (±0.23%) | 0.31 | 0.00 | 0.00 | 2,437,224 |
| isAscii - valid input (pass) | 42,866,386 (±0.30%) | 0.02 | 0.00 | 0.00 | 32,164,436 |
| isAscii - invalid input (throws) | 604,831 (±1.80%) | 1.65 | 0.03 | 0.00 | 454,660 |
| isAscii - invalid input (.silent()) | 15,191,415 (±0.90%) | 0.07 | 0.00 | 0.00 | 11,412,091 |
| isBase64 - valid input (pass) | 18,159,789 (±0.15%) | 0.06 | 0.00 | 0.00 | 13,637,364 |
| isBase64 - invalid input (throws) | 593,626 (±1.36%) | 1.68 | 0.04 | 0.00 | 448,364 |
| isBase64 - invalid input (.silent()) | 10,063,112 (±0.47%) | 0.10 | 0.00 | -0.01 | 7,568,400 |
| isBigint - valid input (pass) | 98,941,562 (±0.08%) | 0.01 | 0.00 | 0.00 | 74,244,800 |
| isBigint - invalid input (throws) | 611,537 (±0.13%) | 1.64 | 0.02 | 0.00 | 461,664 |
| isBigint - invalid input (.silent()) | 17,483,915 (±0.33%) | 0.06 | 0.00 | 0.00 | 13,147,875 |
| isBoolean - valid input (pass) | 99,598,365 (±0.34%) | 0.01 | 0.00 | 0.00 | 74,719,440 |
| isBoolean - invalid input (throws) | 611,424 (±0.44%) | 1.64 | 0.02 | 0.00 | 460,650 |
| isBoolean - invalid input (.silent()) | 16,827,952 (±1.44%) | 0.06 | 0.00 | 0.00 | 12,648,582 |
| isBtcAddress - valid input (pass) | 17,676,850 (±1.09%) | 0.06 | 0.00 | 0.00 | 13,273,875 |
| isBtcAddress - invalid input (throws) | 606,397 (±0.35%) | 1.65 | 0.01 | 0.00 | 457,821 |
| isBtcAddress - invalid input (.silent()) | 13,639,546 (±0.33%) | 0.07 | 0.00 | 0.00 | 10,250,780 |
| isCreditCard - valid input (pass) | 5,884,647 (±0.84%) | 0.17 | 0.01 | 0.00 | 4,417,495 |
| isCreditCard - invalid input (throws) | 425,821 (±0.26%) | 2.35 | 0.08 | 0.00 | 321,058 |
| isCreditCard - invalid input (.silent()) | 4,603,510 (±0.23%) | 0.22 | 0.00 | 0.00 | 3,465,108 |
| isDate - valid input (pass) | 16,751,531 (±0.72%) | 0.06 | 0.00 | 0.00 | 12,578,700 |
| isDate - invalid input (throws) | 449,914 (±0.37%) | 2.22 | 0.07 | 0.00 | 339,864 |
| isDate - invalid input (.silent()) | 11,885,185 (±1.53%) | 0.08 | 0.00 | 0.00 | 8,936,281 |
| isDateString - valid input (pass) | 8,386,694 (±0.40%) | 0.12 | 0.00 | 0.00 | 6,295,538 |
| isDateString - invalid input (throws) | 446,311 (±0.15%) | 2.24 | 0.02 | 0.00 | 336,300 |
| isDateString - invalid input (.silent()) | 10,319,881 (±0.75%) | 0.10 | 0.00 | 0.00 | 7,754,748 |
| isDecimal - valid input (pass) | 5,278,323 (±0.15%) | 0.19 | 0.01 | 0.00 | 3,963,424 |
| isDecimal - invalid input (throws) | 420,598 (±0.24%) | 2.38 | 0.06 | 0.00 | 317,560 |
| isDecimal - invalid input (.silent()) | 4,206,382 (±0.19%) | 0.24 | 0.01 | 0.00 | 3,172,380 |
| isDefined - valid input (pass) | 105,167,055 (±0.18%) | 0.01 | 0.00 | 0.00 | 78,911,110 |
| isDefined - invalid input (throws) | 459,980 (±0.19%) | 2.17 | 0.06 | 0.00 | 346,458 |
| isDefined - invalid input (.silent()) | 17,593,036 (±0.22%) | 0.06 | 0.00 | 0.00 | 13,234,001 |
| isEAN - valid input (pass) | 9,179,886 (±1.36%) | 0.11 | 0.00 | 0.00 | 6,892,565 |
| isEAN - invalid input (throws) | 436,427 (±0.21%) | 2.29 | 0.01 | 0.00 | 329,000 |
| isEAN - invalid input (.silent()) | 6,226,133 (±0.43%) | 0.16 | 0.01 | 0.00 | 4,687,727 |
| isETHAddress - valid input (pass) | 16,090,133 (±3.78%) | 0.06 | 0.00 | 0.00 | 12,084,012 |
| isETHAddress - invalid input (throws) | 450,137 (±0.25%) | 2.22 | 0.07 | 0.00 | 339,379 |
| isETHAddress - invalid input (.silent()) | 14,438,362 (±0.11%) | 0.07 | 0.00 | 0.00 | 10,868,325 |
| isEmail - valid input (pass) | 1,752,426 (±0.59%) | 0.57 | 0.00 | 0.00 | 1,317,783 |
| isEmail - invalid input (throws) | 389,961 (±0.27%) | 2.56 | 0.02 | 0.00 | 294,264 |
| isEmail - invalid input (.silent()) | 2,573,626 (±0.29%) | 0.39 | 0.01 | 0.00 | 1,941,866 |
| isEmpty - valid input (pass) | 101,097,911 (±0.18%) | 0.01 | 0.00 | 0.00 | 75,872,740 |
| isEmpty - invalid input (throws) | 460,915 (±0.30%) | 2.17 | 0.06 | 0.00 | 347,598 |
| isEmpty - invalid input (.silent()) | 17,463,593 (±0.52%) | 0.06 | 0.00 | 0.00 | 13,127,400 |
| isEnum - valid input (pass) | 83,651,609 (±0.99%) | 0.01 | 0.00 | 0.00 | 62,779,152 |
| isEnum - invalid input (throws) | 430,786 (±0.21%) | 2.32 | 0.02 | 0.00 | 325,240 |
| isEnum - invalid input (.silent()) | 5,566,504 (±0.20%) | 0.18 | 0.01 | 0.00 | 4,193,060 |
| isEqual - valid input (pass) | 98,262,422 (±0.73%) | 0.01 | 0.00 | 0.00 | 73,752,075 |
| isEqual - invalid input (throws) | 456,287 (±0.19%) | 2.19 | 0.07 | 0.00 | 343,359 |
| isEqual - invalid input (.silent()) | 15,401,855 (±0.17%) | 0.06 | 0.00 | 0.00 | 11,573,108 |
| isFQDN - valid input (pass) | 6,326,985 (±0.26%) | 0.16 | 0.01 | 0.00 | 4,752,300 |
| isFQDN - invalid input (throws) | 438,932 (±1.30%) | 2.28 | 0.10 | 0.00 | 331,056 |
| isFQDN - invalid input (.silent()) | 8,437,746 (±0.43%) | 0.12 | 0.00 | 0.00 | 6,354,657 |
| isGt - number, valid input (pass) | 102,653,852 (±0.16%) | 0.01 | 0.00 | 0.00 | 77,032,780 |
| isGt - number, invalid input (throws) | 451,263 (±1.40%) | 2.22 | 0.03 | 0.00 | 339,915 |
| isGt - number, invalid input (.silent()) | 12,790,879 (±0.60%) | 0.08 | 0.00 | 0.00 | 9,629,250 |
| isGt - string, caseInsensitive - valid (pass) | 62,718,414 (±0.25%) | 0.02 | 0.00 | 0.00 | 47,064,775 |
| isGte - number, valid input (pass) | 103,549,109 (±0.18%) | 0.01 | 0.00 | 0.00 | 77,703,300 |
| isGte - number, invalid input (throws) | 453,677 (±0.14%) | 2.20 | 0.07 | 0.00 | 342,705 |
| isGte - number, invalid input (.silent()) | 15,462,924 (±0.29%) | 0.06 | 0.00 | 0.00 | 11,623,869 |
| isHash - valid input (pass) | 8,326,532 (±0.39%) | 0.12 | 0.00 | 0.00 | 6,258,966 |
| isHash - invalid input (throws) | 433,839 (±0.84%) | 2.31 | 0.09 | 0.00 | 327,789 |
| isHash - invalid input (.silent()) | 6,604,867 (±0.14%) | 0.15 | 0.00 | 0.00 | 4,980,940 |
| isHex - valid input (pass) | 38,909,451 (±0.27%) | 0.03 | 0.00 | 0.00 | 29,202,852 |
| isHex - invalid input (throws) | 451,922 (±0.33%) | 2.21 | 0.04 | 0.00 | 340,816 |
| isHex - invalid input (.silent()) | 12,597,333 (±0.25%) | 0.08 | 0.00 | 0.00 | 9,473,164 |
| isHexColor - valid input (pass) | 25,193,794 (±0.14%) | 0.04 | 0.00 | 0.00 | 18,909,552 |
| isHexColor - invalid input (throws) | 445,817 (±0.22%) | 2.24 | 0.09 | 0.00 | 335,147 |
| isHexColor - invalid input (.silent()) | 10,120,727 (±0.41%) | 0.10 | 0.00 | 0.00 | 7,613,342 |
| isIBAN - valid input (pass) | 2,577,371 (±0.15%) | 0.39 | 0.01 | 0.00 | 1,937,640 |
| isIBAN - invalid input (throws) | 377,213 (±1.09%) | 2.65 | 0.03 | 0.00 | 284,437 |
| isIBAN - invalid input (.silent()) | 2,174,696 (±0.08%) | 0.46 | 0.01 | 0.00 | 1,636,254 |
| isIP - valid input (pass) | 22,766,681 (±0.14%) | 0.04 | 0.00 | 0.00 | 17,088,244 |
| isIP - invalid input (throws) | 433,372 (±0.96%) | 2.31 | 0.03 | 0.00 | 327,168 |
| isIP - invalid input (.silent()) | 7,766,468 (±0.44%) | 0.13 | 0.00 | 0.00 | 5,840,332 |
| isIPRange - valid input (pass) | 7,430,533 (±0.60%) | 0.13 | 0.00 | 0.00 | 5,580,414 |
| isIPRange - invalid input (throws) | 446,628 (±0.37%) | 2.24 | 0.10 | 0.00 | 335,675 |
| isIPRange - invalid input (.silent()) | 10,616,162 (±0.38%) | 0.09 | 0.00 | 0.00 | 7,981,942 |
| isISSN - valid input (pass) | 9,884,027 (±0.14%) | 0.10 | 0.00 | 0.00 | 7,419,364 |
| isISSN - invalid input (throws) | 428,833 (±0.16%) | 2.33 | 0.02 | 0.00 | 322,465 |
| isISSN - invalid input (.silent()) | 5,972,562 (±0.67%) | 0.17 | 0.00 | 0.00 | 4,499,850 |
| isInstanceOf - valid input (pass) | 93,591,624 (±0.81%) | 0.01 | 0.00 | 0.00 | 70,249,923 |
| isInstanceOf - invalid input (throws) | 447,487 (±0.37%) | 2.23 | 0.05 | 0.00 | 337,824 |
| isInstanceOf - invalid input (.silent()) | 10,584,092 (±0.35%) | 0.09 | 0.00 | 0.00 | 7,955,532 |
| isInteger - valid input (pass) | 98,444,023 (±0.06%) | 0.01 | 0.00 | 0.00 | 73,875,540 |
| isInteger - invalid input (throws) | 454,067 (±0.21%) | 2.20 | 0.06 | 0.00 | 342,576 |
| isInteger - invalid input (.silent()) | 14,145,089 (±0.44%) | 0.07 | 0.00 | 0.01 | 10,628,094 |
| isJWT - valid input (pass) | 6,039,991 (±0.23%) | 0.17 | 0.01 | 0.00 | 4,538,716 |
| isJWT - invalid input (throws) | 438,393 (±0.30%) | 2.28 | 0.17 | 0.00 | 330,537 |
| isJWT - invalid input (.silent()) | 11,273,089 (±0.29%) | 0.09 | 0.01 | 0.00 | 8,476,612 |
| isLowercase - valid input (pass) | 53,486,626 (±0.16%) | 0.02 | 0.00 | 0.00 | 40,130,666 |
| isLowercase - invalid input (throws) | 449,674 (±0.29%) | 2.22 | 0.16 | 0.00 | 338,424 |
| isLowercase - invalid input (.silent()) | 13,471,546 (±1.04%) | 0.07 | 0.00 | 0.00 | 10,136,460 |
| isLt - number, valid input (pass) | 103,042,232 (±0.45%) | 0.01 | 0.00 | 0.00 | 77,338,368 |
| isLt - number, invalid input (throws) | 448,429 (±0.35%) | 2.23 | 0.02 | 0.00 | 338,256 |
| isLt - number, invalid input (.silent()) | 12,017,013 (±0.48%) | 0.08 | 0.00 | 0.00 | 9,055,844 |
| isLte - number, valid input (pass) | 106,446,666 (±0.59%) | 0.01 | 0.00 | 0.00 | 79,885,792 |
| isLte - number, invalid input (throws) | 452,965 (±0.20%) | 2.21 | 0.16 | 0.00 | 341,292 |
| isLte - number, invalid input (.silent()) | 15,430,871 (±0.13%) | 0.06 | 0.00 | 0.00 | 11,598,822 |
| isMACAddress - valid input (pass) | 20,923,526 (±0.98%) | 0.05 | 0.00 | 0.00 | 15,704,544 |
| isMACAddress - invalid input (throws) | 437,839 (±0.59%) | 2.28 | 0.18 | 0.00 | 330,336 |
| isMACAddress - invalid input (.silent()) | 7,752,676 (±0.23%) | 0.13 | 0.01 | 0.00 | 5,836,975 |
| isMobilePhone - valid input (pass) | 767,368 (±0.83%) | 1.30 | 0.11 | 0.00 | 576,639 |
| isMobilePhone - invalid input (throws) | 166,790 (±0.71%) | 6.00 | 0.47 | 0.00 | 125,644 |
| isMobilePhone - invalid input (.silent()) | 309,285 (±0.19%) | 3.23 | 0.01 | 0.00 | 233,740 |
| isNotEmpty - valid input (pass) | 101,171,954 (±0.06%) | 0.01 | 0.00 | 0.00 | 75,935,868 |
| isNotEmpty - invalid input (throws) | 453,998 (±0.08%) | 2.20 | 0.15 | 0.00 | 342,630 |
| isNotEmpty - invalid input (.silent()) | 15,137,246 (±1.34%) | 0.07 | 0.00 | 0.00 | 11,381,320 |
| isNotEqual - valid input (pass) | 103,479,772 (±0.40%) | 0.01 | 0.00 | 0.00 | 77,641,570 |
| isNotEqual - invalid input (throws) | 453,675 (±0.93%) | 2.20 | 0.17 | 0.00 | 342,244 |
| isNotEqual - invalid input (.silent()) | 15,360,559 (±0.17%) | 0.07 | 0.00 | 0.00 | 11,542,000 |
| isNotNull - valid input (pass) | 106,471,983 (±0.34%) | 0.01 | 0.00 | 0.00 | 79,913,418 |
| isNotNull - invalid input (throws) | 421,753 (±0.61%) | 2.37 | 0.08 | 0.00 | 318,990 |
| isNotNull - invalid input (.silent()) | 5,700,678 (±0.10%) | 0.18 | 0.01 | 0.00 | 4,283,445 |
| isNotNullish - valid input (pass) | 105,830,644 (±0.11%) | 0.01 | 0.00 | 0.00 | 79,442,033 |
| isNotNullish - invalid input (throws) | 425,615 (±0.28%) | 2.35 | 0.09 | 0.00 | 320,850 |
| isNotNullish - invalid input (.silent()) | 5,680,909 (±0.19%) | 0.18 | 0.00 | 0.00 | 4,270,608 |
| isNull - valid input (pass) | 104,907,616 (±0.32%) | 0.01 | 0.00 | 0.00 | 78,723,715 |
| isNull - invalid input (throws) | 447,015 (±0.51%) | 2.24 | 0.12 | 0.00 | 337,174 |
| isNull - invalid input (.silent()) | 15,194,671 (±0.61%) | 0.07 | 0.00 | 0.00 | 11,414,046 |
| isNullish - valid input (pass) | 105,635,308 (±0.38%) | 0.01 | 0.00 | 0.00 | 79,294,428 |
| isNullish - invalid input (throws) | 425,194 (±0.62%) | 2.35 | 0.10 | 0.00 | 319,615 |
| isNullish - invalid input (.silent()) | 5,645,838 (±0.08%) | 0.18 | 0.00 | 0.00 | 4,257,482 |
| isNumber - valid input (pass) | 96,755,629 (±0.12%) | 0.01 | 0.00 | 0.00 | 72,608,827 |
| isNumber - invalid input (throws) | 451,020 (±0.10%) | 2.22 | 0.14 | 0.00 | 340,032 |
| isNumber - invalid input (.silent()) | 14,476,330 (±0.70%) | 0.07 | 0.00 | 0.00 | 10,888,584 |
| isObject - flat schema (2 fields) - valid (pass) | 11,470,699 (±0.20%) | 0.09 | 0.00 | 0.00 | 8,617,780 |
| isObject - flat schema (2 fields) - invalid (throws) | 421,762 (±0.23%) | 2.37 | 0.09 | 0.00 | 318,525 |
| isObject - flat schema (2 fields) - invalid (.silent()) | 6,271,806 (±0.32%) | 0.16 | 0.01 | 0.00 | 4,722,394 |
| isObject - wide schema (50 fields) - valid (pass) | 469,866 (±0.63%) | 2.13 | 0.04 | 0.00 | 354,032 |
| isObject - sparse input (3 of 100 optional fields) - valid (pass) | 8,376,492 (±0.48%) | 0.12 | 0.01 | 0.00 | 6,290,767 |
| isObject - detectCircular:true, non-circular - valid (pass) | 8,448,519 (±0.51%) | 0.12 | 0.00 | 0.00 | 6,342,012 |
| isObject - additionalFields:"error", extra field present (throws) | 423,376 (±0.18%) | 2.36 | 0.15 | 0.00 | 319,600 |
| isObject - caseInSensitive:true - valid (pass) | 8,302,898 (±0.50%) | 0.12 | 0.01 | 0.00 | 6,241,752 |
| isObject - nested isObject (1 level) - valid (pass) | 6,235,919 (±0.10%) | 0.16 | 0.01 | 0.00 | 4,685,148 |
| isObjectId - valid input (pass) | 30,396,544 (±0.38%) | 0.03 | 0.00 | 0.00 | 22,816,924 |
| isObjectId - invalid input (throws) | 412,265 (±6.46%) | 2.43 | 0.13 | 0.00 | 311,040 |
| isObjectId - invalid input (.silent()) | 12,489,086 (±0.35%) | 0.08 | 0.00 | 0.00 | 9,399,047 |
| isPassportNumber - valid input (pass) | 17,152,207 (±0.20%) | 0.06 | 0.00 | 0.00 | 12,877,965 |
| isPassportNumber - invalid input (throws) | 441,588 (±1.42%) | 2.26 | 0.20 | 0.00 | 333,303 |
| isPassportNumber - invalid input (.silent()) | 9,151,452 (±0.32%) | 0.11 | 0.00 | 0.00 | 6,881,838 |
| isPort - valid input (pass) | 23,227,494 (±0.51%) | 0.04 | 0.00 | 0.00 | 17,430,933 |
| isPort - invalid input (throws) | 441,934 (±0.13%) | 2.26 | 0.18 | 0.00 | 333,405 |
| isPort - invalid input (.silent()) | 10,134,410 (±0.09%) | 0.10 | 0.00 | 0.00 | 7,631,568 |
| isRecord - valid input (pass) | 8,427,905 (±0.24%) | 0.12 | 0.00 | 0.00 | 6,329,122 |
| isRecord - invalid input (throws) | 417,565 (±0.17%) | 2.39 | 0.21 | 0.00 | 315,518 |
| isRecord - invalid input (.silent()) | 5,219,004 (±0.23%) | 0.19 | 0.01 | 0.00 | 3,925,269 |
| isSWIFT - valid input (pass) | 19,746,494 (±0.82%) | 0.05 | 0.00 | 0.00 | 14,831,028 |
| isSWIFT - invalid input (throws) | 442,244 (±0.23%) | 2.26 | 0.16 | 0.00 | 334,170 |
| isSWIFT - invalid input (.silent()) | 10,009,873 (±0.27%) | 0.10 | 0.01 | 0.00 | 7,529,125 |
| isString - valid input (pass) | 98,347,563 (±0.34%) | 0.01 | 0.00 | 0.00 | 73,811,268 |
| isString - invalid input (throws) | 448,404 (±0.25%) | 2.23 | 0.13 | 0.00 | 338,436 |
| isString - invalid input (.silent()) | 14,257,281 (±0.41%) | 0.07 | 0.00 | 0.00 | 10,724,616 |
| isTime - valid input (pass) | 11,721,730 (±0.28%) | 0.09 | 0.00 | 0.00 | 8,803,063 |
| isTime - invalid input (throws) | 438,045 (±0.36%) | 2.28 | 0.10 | 0.00 | 329,850 |
| isTime - invalid input (.silent()) | 8,816,016 (±0.49%) | 0.11 | 0.01 | 0.00 | 6,626,610 |
| isTuple - valid input (pass) | 13,756,319 (±0.24%) | 0.07 | 0.00 | 0.00 | 10,326,910 |
| isTuple - invalid input (throws) | 429,804 (±1.06%) | 2.33 | 0.04 | 0.00 | 324,156 |
| isTuple - invalid input (.silent()) | 7,080,207 (±0.35%) | 0.14 | 0.01 | 0.00 | 5,329,272 |
| isURL - valid input (pass) | 1,377,100 (±0.49%) | 0.73 | 0.03 | 0.00 | 1,035,693 |
| isURL - invalid input (throws) | 447,390 (±0.22%) | 2.24 | 0.19 | 0.00 | 337,216 |
| isURL - invalid input (.silent()) | 11,788,177 (±0.30%) | 0.08 | 0.00 | 0.00 | 8,870,347 |
| isUUID - valid input (pass) | 19,416,389 (±0.59%) | 0.05 | 0.00 | 0.00 | 14,582,168 |
| isUUID - invalid input (throws) | 451,003 (±0.20%) | 2.22 | 0.14 | 0.00 | 340,750 |
| isUUID - invalid input (.silent()) | 12,794,905 (±0.73%) | 0.08 | 0.00 | 0.00 | 9,619,542 |
| isUndefined - valid input (pass) | 101,473,671 (±0.06%) | 0.01 | 0.00 | 0.00 | 76,151,166 |
| isUndefined - invalid input (throws) | 448,307 (±0.89%) | 2.23 | 0.15 | 0.00 | 337,722 |
| isUndefined - invalid input (.silent()) | 14,288,140 (±0.37%) | 0.07 | 0.00 | 0.00 | 10,744,018 |
| isUppercase - valid input (pass) | 42,924,448 (±0.14%) | 0.02 | 0.00 | 0.00 | 32,229,763 |
| isUppercase - invalid input (throws) | 444,629 (±0.73%) | 2.25 | 0.16 | 0.00 | 336,288 |
| isUppercase - invalid input (.silent()) | 11,775,981 (±0.25%) | 0.08 | 0.00 | 0.00 | 8,862,100 |
| isVATNumber - valid input (pass) | 26,519,764 (±0.07%) | 0.04 | 0.00 | 0.00 | 19,900,314 |
| isVATNumber - invalid input (throws) | 448,130 (±0.29%) | 2.23 | 0.20 | 0.00 | 338,100 |
| isVATNumber - invalid input (.silent()) | 11,736,516 (±0.58%) | 0.09 | 0.00 | 0.00 | 8,823,772 |
| lengthMax - valid input (pass) | 15,342,430 (±0.21%) | 0.07 | 0.00 | 0.00 | 11,521,880 |
| lengthMax - invalid input (throws) | 402,724 (±0.28%) | 2.48 | 0.06 | 0.00 | 303,525 |
| lengthMax - invalid input (.silent()) | 3,897,994 (±1.13%) | 0.26 | 0.01 | 0.00 | 2,945,040 |
| lengthMin - valid input (pass) | 15,130,928 (±0.80%) | 0.07 | 0.00 | 0.00 | 11,374,992 |
| lengthMin - invalid input (throws) | 412,615 (±0.21%) | 2.42 | 0.10 | 0.00 | 310,761 |
| lengthMin - invalid input (.silent()) | 4,008,016 (±0.48%) | 0.25 | 0.02 | 0.00 | 3,020,409 |
| matches - valid input (pass) | 59,951,757 (±0.22%) | 0.02 | 0.00 | 0.00 | 45,007,314 |
| matches - invalid input (throws) | 419,698 (±0.11%) | 2.38 | 0.12 | 0.00 | 316,940 |
| matches - invalid input (.silent()) | 4,498,122 (±0.74%) | 0.22 | 0.01 | 0.00 | 3,393,104 |
| nullable - null input (pass, short-circuits before nested rule) | 103,885,880 (±0.30%) | 0.01 | 0.00 | 0.00 | 77,960,610 |
| nullable - defined valid input (pass, delegates to nested rule) | 60,571,073 (±0.78%) | 0.02 | 0.00 | 0.00 | 45,466,000 |
| nullable - defined invalid input (throws from nested rule) | 331,583 (±0.28%) | 3.02 | 0.23 | 0.00 | 250,228 |
| oneOf - simple union, matches 1st rule (pass) | 30,952,170 (±0.33%) | 0.03 | 0.00 | 0.01 | 23,227,568 |
| oneOf - simple union, matches 2nd (last) rule (pass) | 21,797,459 (±0.63%) | 0.05 | 0.01 | 0.00 | 16,366,511 |
| oneOf - simple union, no rule matches (throws) | 439,320 (±1.36%) | 2.28 | 0.02 | 0.00 | 330,864 |
| oneOf - simple union, no rule matches (.silent()) | 8,571,740 (±0.41%) | 0.12 | 0.02 | 0.00 | 6,448,424 |
| oneOf - discriminated, matches 1st branch (pass) | 7,819,892 (±0.22%) | 0.13 | 0.01 | 0.00 | 5,872,428 |
| oneOf - discriminated, matches 2nd (last) branch (pass) | 6,588,968 (±0.14%) | 0.15 | 0.05 | 0.05 | 4,952,610 |
| oneOf - discriminated, no branch matches (throws) | 427,024 (±0.15%) | 2.34 | 0.72 | 0.00 | 322,960 |
| optional - undefined input (pass, short-circuits before nested rule) | 119,599,253 (±0.73%) | 0.01 | 0.00 | 0.00 | 89,780,814 |
| optional - defined valid input (pass, delegates to nested rule) | 59,433,690 (±0.53%) | 0.02 | 0.00 | 0.00 | 44,598,208 |
| optional - defined invalid input (throws from nested rule) | 327,511 (±0.90%) | 3.05 | 1.07 | 0.00 | 247,191 |
| pipe - 1 step - valid (pass) | 57,769,047 (±0.19%) | 0.02 | 0.00 | 0.00 | 43,378,470 |
| pipe - 2 steps - valid (pass) | 40,521,808 (±0.10%) | 0.02 | 0.01 | 0.00 | 30,427,110 |
| pipe - 3 steps - valid (pass) | 30,626,538 (±0.44%) | 0.03 | 0.00 | 0.00 | 22,985,556 |
| pipe - 2 steps - invalid, fails on step 2 (throws) | 359,429 (±0.31%) | 2.78 | 0.15 | 0.00 | 270,970 |
| pipe - 2 steps - invalid, fails on step 2 (.silent()) | 357,065 (±0.23%) | 2.80 | 0.16 | 0.00 | 269,780 |
| pipe - returnIndex option - valid (pass) | 39,005,885 (±0.12%) | 0.03 | 0.00 | 0.00 | 29,274,784 |
| range - number, valid input (pass) | 106,683,726 (±0.65%) | 0.01 | 0.00 | 0.00 | 80,067,357 |
| range - number, invalid input (throws) | 451,689 (±0.48%) | 2.21 | 0.17 | 0.00 | 340,750 |
| range - number, invalid input (.silent()) | 14,767,566 (±0.82%) | 0.07 | 0.01 | 0.00 | 11,095,736 |
| required - defined valid input (pass, delegates to nested rule) | 68,744,421 (±1.00%) | 0.01 | 0.00 | 0.00 | 51,595,264 |
| required - undefined input (throws immediately) | 454,652 (±0.43%) | 2.20 | 0.15 | 0.00 | 342,720 |
| required - undefined input with a default (pass) | 68,096,761 (±0.13%) | 0.01 | 0.00 | 0.00 | 51,099,930 |
| stringReplace - string input (pass) | 22,283,287 (±0.44%) | 0.04 | 0.01 | 0.00 | 16,767,370 |
| stringReplace - null input (pass through unchanged) | 105,793,844 (±0.32%) | 0.01 | 0.00 | 0.00 | 79,385,052 |
| stringSplit - string input (pass) | 37,904,316 (±2.70%) | 0.03 | 0.01 | 0.00 | 28,462,980 |
| stringSplit - null input (pass through unchanged) | 107,354,870 (±0.42%) | 0.01 | 0.00 | 0.00 | 80,560,832 |
| trim - string input (pass) | 64,717,757 (±0.16%) | 0.02 | 0.00 | 0.00 | 48,582,050 |
| trim - null input (pass through unchanged) | 106,890,611 (±0.51%) | 0.01 | 0.00 | 0.00 | 80,212,326 |
| trimEnd - string input (pass) | 67,136,673 (±0.85%) | 0.01 | 0.00 | 0.00 | 50,404,354 |
| trimStart - string input (pass) | 67,314,384 (±0.24%) | 0.01 | 0.00 | 0.00 | 50,553,360 |
