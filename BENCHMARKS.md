# Benchmarks

Generated 2026-12-28T17:48:23.169Z - Node v24.15.0.

| Name | Ops/sec | Mean time (µs) | Heap/op (B) | RSS/op (B) | Samples |
| :--- | ---: | ---: | ---: | ---: | ---: |
| allOf - 1 rule - valid (pass) | 36,962,336 (±0.49%) | 0.03 | 0 | 0 | 27,733,824 |
| allOf - 2 rules - valid (pass) | 31,785,761 (±0.17%) | 0.03 | 0 | 0 | 23,868,060 |
| allOf - 3 rules - valid (pass) | 27,019,789 (±1.85%) | 0.04 | 0 | 0 | 20,290,689 |
| allOf - 3 rules - invalid, fails 1st rule (throws) | 576,846 (±0.28%) | 1.73 | 12 | 1 | 434,367 |
| allOf - 3 rules - invalid, fails last rule (throws) | 595,985 (±1.86%) | 1.68 | 25 | 0 | 449,120 |
| allOf - 3 rules - invalid, fails last rule (.silent()) | 12,463,233 (±0.21%) | 0.08 | 0 | 0 | 9,363,300 |
| exists - key present with a value (pass) | 20,733,179 (±0.81%) | 0.05 | 1 | 0 | 15,562,378 |
| exists - key present but undefined (pass) | 17,887,843 (±0.29%) | 0.06 | 0 | 0 | 13,431,936 |
| exists - key missing entirely (throws) | 526,836 (±0.20%) | 1.90 | 37 | 0 | 397,032 |
| fixed - any input (always passes) | 118,762,494 (±0.37%) | 0.01 | 0 | 0 | 89,155,904 |
| forwardRef - valid input (pass) | 61,609,859 (±0.23%) | 0.02 | 0 | 0 | 46,228,494 |
| forwardRef - invalid input (throws) | 597,119 (±0.43%) | 1.67 | 22 | 0 | 451,619 |
| forwardRef - invalid input (.silent()) | 17,090,893 (±1.91%) | 0.06 | 1 | 0 | 12,845,430 |
| getLength - string (pass) | 97,261,433 (±0.63%) | 0.01 | 0 | 0 | 72,985,290 |
| getLength - array (pass) | 71,471,804 (±0.62%) | 0.01 | 0 | 0 | 53,650,261 |
| getLength - Set (pass) | 63,333,639 (±0.78%) | 0.02 | 0 | 0 | 47,524,935 |
| getLength - unsupported type (throws) | 621,083 (±0.57%) | 1.61 | 16 | 0 | 468,720 |
| iif - check holds (pass) | 43,700,685 (±0.11%) | 0.02 | 0 | 0 | 32,800,419 |
| iif - check does not hold (pass) | 12,671,050 (±0.37%) | 0.08 | 0 | 0 | 9,513,930 |
| isAlpha - valid input (pass) | 35,120,790 (±0.34%) | 0.03 | 0 | -1 | 26,350,662 |
| isAlpha - invalid input (throws) | 614,644 (±0.29%) | 1.63 | 4 | 0 | 463,169 |
| isAlpha - invalid input (.silent()) | 14,608,700 (±1.05%) | 0.07 | 0 | 0 | 10,975,635 |
| isAlphanumeric - valid input (pass) | 40,376,372 (±0.23%) | 0.02 | 1 | 0 | 30,289,960 |
| isAlphanumeric - invalid input (throws) | 587,816 (±1.05%) | 1.70 | 41 | 0 | 443,394 |
| isAlphanumeric - invalid input (.silent()) | 14,764,341 (±0.46%) | 0.07 | 1 | 0 | 11,091,984 |
| isAny - any input (always passes) | 106,820,604 (±1.01%) | 0.01 | 0 | 0 | 80,177,440 |
| isArray(20 items) - all valid (pass) | 5,689,347 (±0.50%) | 0.18 | 2 | 0 | 4,273,024 |
| isArray(20 items) - one invalid item (throws) | 532,674 (±0.20%) | 1.88 | 53 | 1 | 401,960 |
| isArray(20 items) - one invalid item (.silent()) | 3,731,891 (±0.82%) | 0.27 | 4 | 0 | 2,810,270 |
| isAscii - valid input (pass) | 42,698,321 (±0.26%) | 0.02 | 1 | -3 | 32,042,400 |
| isAscii - invalid input (throws) | 607,652 (±0.19%) | 1.65 | 28 | 0 | 457,413 |
| isAscii - invalid input (.silent()) | 14,965,464 (±1.49%) | 0.07 | 2 | 0 | 11,255,538 |
| isBase64 - valid input (pass) | 18,250,125 (±0.66%) | 0.05 | 1 | 0 | 13,694,850 |
| isBase64 - invalid input (throws) | 593,600 (±0.75%) | 1.68 | 32 | 0 | 447,894 |
| isBase64 - invalid input (.silent()) | 10,294,023 (±0.39%) | 0.10 | 0 | 0 | 7,744,284 |
| isBigint - valid input (pass) | 96,543,847 (±0.68%) | 0.01 | 0 | 0 | 72,458,487 |
| isBigint - invalid input (throws) | 616,341 (±0.16%) | 1.62 | 35 | 0 | 463,872 |
| isBigint - invalid input (.silent()) | 17,622,863 (±0.72%) | 0.06 | 2 | 0 | 13,246,261 |
| isBoolean - valid input (pass) | 99,818,004 (±0.26%) | 0.01 | 0 | 0 | 74,891,052 |
| isBoolean - invalid input (throws) | 460,110 (±0.27%) | 2.17 | 69 | 0 | 346,656 |
| isBoolean - invalid input (.silent()) | 17,505,006 (±0.84%) | 0.06 | 0 | 0 | 13,157,725 |
| isBtcAddress - valid input (pass) | 17,645,427 (±0.58%) | 0.06 | 0 | 0 | 13,253,410 |
| isBtcAddress - invalid input (throws) | 451,661 (±1.64%) | 2.21 | 62 | 0 | 341,040 |
| isBtcAddress - invalid input (.silent()) | 13,857,608 (±0.27%) | 0.07 | 3 | 0 | 10,418,220 |
| isCreditCard - valid input (pass) | 5,797,804 (±0.52%) | 0.17 | 3 | 0 | 4,352,879 |
| isCreditCard - invalid input (throws) | 425,072 (±0.18%) | 2.35 | 100 | 0 | 320,580 |
| isCreditCard - invalid input (.silent()) | 4,516,202 (±0.57%) | 0.22 | 2 | 0 | 3,398,106 |
| isDate - valid input (pass) | 16,886,203 (±0.56%) | 0.06 | 0 | 0 | 12,675,243 |
| isDate - invalid input (throws) | 452,765 (±0.57%) | 2.21 | 69 | 0 | 341,848 |
| isDate - invalid input (.silent()) | 11,254,428 (±3.95%) | 0.09 | 2 | 0 | 8,459,688 |
| isDateString - valid input (pass) | 8,101,770 (±1.01%) | 0.12 | 2 | 0 | 6,082,527 |
| isDateString - invalid input (throws) | 449,046 (±0.49%) | 2.23 | 1 | 0 | 338,988 |
| isDateString - invalid input (.silent()) | 10,403,434 (±0.63%) | 0.10 | 2 | 0 | 7,822,800 |
| isDecimal - valid input (pass) | 5,270,809 (±0.60%) | 0.19 | 4 | 0 | 3,959,080 |
| isDecimal - invalid input (throws) | 416,524 (±0.53%) | 2.40 | 64 | 0 | 314,168 |
| isDecimal - invalid input (.silent()) | 4,231,567 (±0.19%) | 0.24 | 4 | 0 | 3,191,805 |
| isDefined - valid input (pass) | 105,362,384 (±0.33%) | 0.01 | 0 | 0 | 79,065,792 |
| isDefined - invalid input (throws) | 456,460 (±0.42%) | 2.19 | 59 | 0 | 344,160 |
| isDefined - invalid input (.silent()) | 17,692,314 (±0.60%) | 0.06 | 1 | 0 | 13,297,660 |
| isEAN - valid input (pass) | 9,237,139 (±0.15%) | 0.11 | 2 | 0 | 6,932,400 |
| isEAN - invalid input (throws) | 434,993 (±1.56%) | 2.30 | 108 | 0 | 327,488 |
| isEAN - invalid input (.silent()) | 6,219,582 (±0.36%) | 0.16 | 3 | 0 | 4,681,672 |
| isETHAddress - valid input (pass) | 17,940,081 (±1.11%) | 0.06 | 2 | 0 | 13,478,326 |
| isETHAddress - invalid input (throws) | 454,808 (±0.84%) | 2.20 | 59 | 0 | 342,720 |
| isETHAddress - invalid input (.silent()) | 14,821,946 (±0.16%) | 0.07 | 0 | 0 | 11,163,492 |
| isEmail - valid input (pass) | 1,761,923 (±0.12%) | 0.57 | 23 | 0 | 1,324,701 |
| isEmail - invalid input (throws) | 390,612 (±0.26%) | 2.56 | 6 | 0 | 294,624 |
| isEmail - invalid input (.silent()) | 2,583,547 (±0.44%) | 0.39 | 1 | 0 | 1,944,591 |
| isEmpty - valid input (pass) | 101,828,906 (±0.19%) | 0.01 | 0 | 0 | 76,390,506 |
| isEmpty - invalid input (throws) | 452,916 (±1.39%) | 2.21 | 56 | 0 | 341,210 |
| isEmpty - invalid input (.silent()) | 18,033,821 (±0.46%) | 0.06 | 1 | 0 | 13,545,888 |
| isEnum - valid input (pass) | 82,286,495 (±0.89%) | 0.01 | 0 | 0 | 61,741,812 |
| isEnum - invalid input (throws) | 427,506 (±0.69%) | 2.34 | 2 | 0 | 322,586 |
| isEnum - invalid input (.silent()) | 5,493,913 (±0.28%) | 0.18 | 4 | 0 | 4,139,525 |
| isEqual - valid input (pass) | 101,679,050 (±0.70%) | 0.01 | 0 | 0 | 76,325,054 |
| isEqual - invalid input (throws) | 452,189 (±0.27%) | 2.21 | 71 | 0 | 341,231 |
| isEqual - invalid input (.silent()) | 15,556,529 (±0.18%) | 0.06 | 2 | 0 | 11,696,259 |
| isFQDN - valid input (pass) | 6,471,141 (±0.30%) | 0.15 | 4 | 0 | 4,861,736 |
| isFQDN - invalid input (throws) | 441,933 (±0.10%) | 2.26 | 105 | 0 | 334,165 |
| isFQDN - invalid input (.silent()) | 8,444,431 (±0.52%) | 0.12 | 3 | 0 | 6,347,355 |
| isGt - number, valid input (pass) | 103,325,823 (±0.16%) | 0.01 | 0 | 0 | 77,580,568 |
| isGt - number, invalid input (throws) | 452,921 (±0.49%) | 2.21 | 33 | 0 | 341,220 |
| isGt - number, invalid input (.silent()) | 12,869,501 (±0.34%) | 0.08 | 3 | 0 | 9,669,052 |
| isGt - string, caseInsensitive - valid (pass) | 63,130,376 (±0.10%) | 0.02 | 0 | 0 | 47,370,365 |
| isGte - number, valid input (pass) | 106,962,363 (±0.20%) | 0.01 | 0 | 0 | 80,311,803 |
| isGte - number, invalid input (throws) | 450,367 (±0.70%) | 2.22 | 69 | 0 | 340,292 |
| isGte - number, invalid input (.silent()) | 15,554,641 (±0.19%) | 0.06 | 0 | 0 | 11,690,220 |
| isHash - valid input (pass) | 8,324,213 (±1.17%) | 0.12 | 1 | 0 | 6,261,534 |
| isHash - invalid input (throws) | 434,220 (±0.25%) | 2.30 | 54 | 0 | 326,890 |
| isHash - invalid input (.silent()) | 6,636,201 (±0.28%) | 0.15 | 3 | 0 | 4,996,027 |
| isHex - valid input (pass) | 38,998,257 (±0.65%) | 0.03 | 1 | 0 | 29,264,550 |
| isHex - invalid input (throws) | 448,543 (±0.85%) | 2.23 | 35 | 0 | 337,705 |
| isHex - invalid input (.silent()) | 13,057,798 (±0.19%) | 0.08 | 3 | 0 | 9,821,196 |
| isHexColor - valid input (pass) | 25,636,705 (±0.05%) | 0.04 | 1 | 0 | 19,242,600 |
| isHexColor - invalid input (throws) | 441,508 (±0.49%) | 2.26 | 83 | 0 | 332,424 |
| isHexColor - invalid input (.silent()) | 10,063,642 (±0.28%) | 0.10 | 1 | 0 | 7,569,386 |
| isIBAN - valid input (pass) | 2,583,949 (±0.21%) | 0.39 | 13 | 0 | 1,944,150 |
| isIBAN - invalid input (throws) | 377,592 (±0.22%) | 2.65 | 26 | 0 | 284,350 |
| isIBAN - invalid input (.silent()) | 2,187,811 (±0.73%) | 0.46 | 16 | 0 | 1,647,597 |
| isIP - valid input (pass) | 22,538,590 (±0.19%) | 0.04 | 1 | 0 | 16,916,240 |
| isIP - invalid input (throws) | 435,427 (±1.01%) | 2.30 | 31 | 0 | 327,744 |
| isIP - invalid input (.silent()) | 7,748,155 (±0.39%) | 0.13 | 5 | 11 | 5,833,620 |
| isIPRange - valid input (pass) | 7,683,341 (±0.31%) | 0.13 | 7 | 0 | 5,771,256 |
| isIPRange - invalid input (throws) | 445,825 (±0.12%) | 2.24 | 202 | 0 | 335,353 |
| isIPRange - invalid input (.silent()) | 10,395,283 (±0.22%) | 0.10 | 6 | 0 | 7,813,322 |
| isISSN - valid input (pass) | 9,861,081 (±0.31%) | 0.10 | 7 | 0 | 7,402,752 |
| isISSN - invalid input (throws) | 428,409 (±0.68%) | 2.33 | 19 | 0 | 322,586 |
| isISSN - invalid input (.silent()) | 6,076,589 (±0.21%) | 0.16 | 6 | 0 | 4,576,149 |
| isInstanceOf - valid input (pass) | 96,542,388 (±0.60%) | 0.01 | 0 | 0 | 72,476,651 |
| isInstanceOf - invalid input (throws) | 446,747 (±0.48%) | 2.24 | 39 | 0 | 336,960 |
| isInstanceOf - invalid input (.silent()) | 10,617,810 (±1.05%) | 0.09 | 7 | 0 | 7,982,441 |
| isInteger - valid input (pass) | 98,884,937 (±0.98%) | 0.01 | 0 | 0 | 74,223,240 |
| isInteger - invalid input (throws) | 440,524 (±0.30%) | 2.27 | 149 | 0 | 332,519 |
| isInteger - invalid input (.silent()) | 13,826,761 (±1.21%) | 0.07 | 2 | 0 | 10,393,500 |
| isJWT - valid input (pass) | 5,831,062 (±1.01%) | 0.17 | 14 | 0 | 4,381,282 |
| isJWT - invalid input (throws) | 437,610 (±0.95%) | 2.29 | 151 | 0 | 329,904 |
| isJWT - invalid input (.silent()) | 10,953,418 (±0.42%) | 0.09 | 6 | 0 | 8,235,752 |
| isLowercase - valid input (pass) | 52,968,922 (±0.99%) | 0.02 | 0 | 0 | 39,750,048 |
| isLowercase - invalid input (throws) | 439,894 (±0.55%) | 2.27 | 139 | 0 | 332,328 |
| isLowercase - invalid input (.silent()) | 12,856,670 (±0.45%) | 0.08 | 2 | 0 | 9,670,698 |
| isLt - number, valid input (pass) | 102,321,634 (±1.04%) | 0.01 | 1 | 0 | 76,813,230 |
| isLt - number, invalid input (throws) | 438,054 (±0.42%) | 2.28 | 201 | 0 | 330,400 |
| isLt - number, invalid input (.silent()) | 11,908,566 (±0.40%) | 0.08 | 6 | 0 | 8,952,192 |
| isLte - number, valid input (pass) | 102,800,426 (±0.62%) | 0.01 | 0 | 0 | 77,140,130 |
| isLte - number, invalid input (throws) | 441,590 (±0.33%) | 2.26 | 143 | 0 | 332,905 |
| isLte - number, invalid input (.silent()) | 15,254,155 (±0.36%) | 0.07 | 4 | 0 | 11,467,852 |
| isMACAddress - valid input (pass) | 21,672,457 (±0.40%) | 0.05 | 3 | 0 | 16,260,770 |
| isMACAddress - invalid input (throws) | 410,906 (±0.88%) | 2.43 | 160 | 0 | 309,604 |
| isMACAddress - invalid input (.silent()) | 7,668,334 (±0.17%) | 0.13 | 8 | 0 | 5,773,251 |
| isMobilePhone - valid input (pass) | 18,179,429 (±0.24%) | 0.06 | 2 | 0 | 13,643,609 |
| isMobilePhone - invalid input (throws) | 161,772 (±0.62%) | 6.18 | 479 | 0 | 121,716 |
| isMobilePhone - invalid input (.silent()) | 298,245 (±0.28%) | 3.35 | 275 | 0 | 225,277 |
| isNotEmpty - valid input (pass) | 97,297,763 (±0.18%) | 0.01 | 1 | 0 | 73,017,036 |
| isNotEmpty - invalid input (throws) | 438,604 (±0.39%) | 2.28 | 117 | 0 | 329,707 |
| isNotEmpty - invalid input (.silent()) | 14,612,064 (±0.82%) | 0.07 | 5 | 0 | 10,973,979 |
| isNotEqual - valid input (pass) | 99,700,410 (±0.48%) | 0.01 | 0 | 0 | 74,832,228 |
| isNotEqual - invalid input (throws) | 435,909 (±0.08%) | 2.29 | 120 | 0 | 327,964 |
| isNotEqual - invalid input (.silent()) | 14,912,574 (±0.29%) | 0.07 | 5 | 0 | 11,213,664 |
| isNotNull - valid input (pass) | 102,408,703 (±0.67%) | 0.01 | 1 | 0 | 76,848,446 |
| isNotNull - invalid input (throws) | 413,794 (±0.96%) | 2.42 | 38 | 0 | 312,498 |
| isNotNull - invalid input (.silent()) | 5,579,062 (±0.43%) | 0.18 | 9 | 0 | 4,199,260 |
| isNotNullish - valid input (pass) | 102,253,189 (±0.65%) | 0.01 | 0 | 0 | 76,737,408 |
| isNotNullish - invalid input (throws) | 411,046 (±0.20%) | 2.43 | 55 | 0 | 309,700 |
| isNotNullish - invalid input (.silent()) | 5,548,107 (±0.09%) | 0.18 | 9 | 0 | 4,167,240 |
| isNull - valid input (pass) | 102,234,132 (±0.31%) | 0.01 | 0 | 0 | 76,720,000 |
| isNull - invalid input (throws) | 433,849 (±1.05%) | 2.30 | 116 | 0 | 327,360 |
| isNull - invalid input (.silent()) | 14,942,756 (±1.26%) | 0.07 | 3 | 0 | 11,235,608 |
| isNullish - valid input (pass) | 102,124,788 (±0.55%) | 0.01 | 0 | 0 | 76,658,308 |
| isNullish - invalid input (throws) | 412,007 (±0.40%) | 2.43 | 61 | 0 | 310,700 |
| isNullish - invalid input (.silent()) | 5,635,130 (±0.41%) | 0.18 | 9 | 0 | 4,245,120 |
| isNumber - valid input (pass) | 92,934,633 (±0.63%) | 0.01 | 0 | 0 | 69,753,210 |
| isNumber - invalid input (throws) | 434,577 (±0.53%) | 2.30 | 110 | 0 | 328,301 |
| isNumber - invalid input (.silent()) | 13,727,623 (±1.53%) | 0.07 | 3 | 0 | 10,331,775 |
| isObject - flat schema (2 fields) - valid (pass) | 11,269,480 (±0.74%) | 0.09 | 1 | 0 | 8,464,220 |
| isObject - flat schema (2 fields) - invalid (throws) | 411,161 (±0.47%) | 2.43 | 39 | 0 | 309,890 |
| isObject - flat schema (2 fields) - invalid (.silent()) | 6,209,749 (±0.84%) | 0.16 | 1 | 0 | 4,673,720 |
| isObject - wide schema (50 fields) - valid (pass) | 451,913 (±1.36%) | 2.21 | 35 | 0 | 340,896 |
| isObject - sparse input (3 of 100 optional fields) - valid (pass) | 7,899,286 (±0.61%) | 0.13 | 10 | 0 | 5,937,696 |
| isObject - detectCircular:true, non-circular - valid (pass) | 8,077,565 (±0.54%) | 0.12 | 2 | 0 | 6,065,376 |
| isObject - additionalFields:"error", extra field present (throws) | 414,484 (±0.84%) | 2.41 | 136 | 0 | 312,167 |
| isObject - caseInSensitive:true - valid (pass) | 7,879,558 (±0.15%) | 0.13 | 4 | 0 | 5,923,663 |
| isObject - nested isObject (1 level) - valid (pass) | 6,205,393 (±0.30%) | 0.16 | 0 | 0 | 4,662,282 |
| isObjectId - valid input (pass) | 30,636,539 (±0.43%) | 0.03 | 2 | 0 | 23,004,630 |
| isObjectId - invalid input (throws) | 445,364 (±0.82%) | 2.25 | 145 | 0 | 335,823 |
| isObjectId - invalid input (.silent()) | 12,874,144 (±0.26%) | 0.08 | 1 | 0 | 9,688,777 |
| isPassportNumber - valid input (pass) | 16,870,766 (±0.77%) | 0.06 | 2 | 0 | 12,666,472 |
| isPassportNumber - invalid input (throws) | 442,809 (±0.22%) | 2.26 | 208 | 0 | 334,560 |
| isPassportNumber - invalid input (.silent()) | 9,251,579 (±0.16%) | 0.11 | 2 | 0 | 6,958,896 |
| isPort - valid input (pass) | 23,408,979 (±0.42%) | 0.04 | 3 | 0 | 17,576,997 |
| isPort - invalid input (throws) | 442,837 (±0.31%) | 2.26 | 180 | 0 | 333,676 |
| isPort - invalid input (.silent()) | 9,863,201 (±0.15%) | 0.10 | 5 | 0 | 7,410,564 |
| isRecord - valid input (pass) | 8,355,992 (±0.11%) | 0.12 | 1 | 0 | 6,274,989 |
| isRecord - invalid input (throws) | 417,139 (±0.08%) | 2.40 | 197 | 0 | 314,075 |
| isRecord - invalid input (.silent()) | 5,321,356 (±0.14%) | 0.19 | 14 | 0 | 4,014,400 |
| isSWIFT - valid input (pass) | 21,139,992 (±0.12%) | 0.05 | 3 | 0 | 15,870,052 |
| isSWIFT - invalid input (throws) | 440,501 (±1.21%) | 2.27 | 157 | 0 | 332,748 |
| isSWIFT - invalid input (.silent()) | 10,388,709 (±0.09%) | 0.10 | 3 | 0 | 7,807,844 |
| isString - valid input (pass) | 98,012,896 (±0.33%) | 0.01 | 1 | 0 | 73,554,820 |
| isString - invalid input (throws) | 449,542 (±0.36%) | 2.22 | 145 | 0 | 339,379 |
| isString - invalid input (.silent()) | 14,362,732 (±1.31%) | 0.07 | 1 | 0 | 10,786,888 |
| isTime - valid input (pass) | 11,642,445 (±0.38%) | 0.09 | 1 | 0 | 8,743,824 |
| isTime - invalid input (throws) | 437,824 (±0.17%) | 2.28 | 93 | 0 | 330,785 |
| isTime - invalid input (.silent()) | 8,935,885 (±0.50%) | 0.11 | 2 | 0 | 6,714,331 |
| isTuple - valid input (pass) | 16,193,775 (±0.45%) | 0.06 | 2 | 0 | 12,155,483 |
| isTuple - invalid input (throws) | 427,351 (±0.56%) | 2.34 | 177 | 0 | 321,950 |
| isTuple - invalid input (.silent()) | 7,344,807 (±0.52%) | 0.14 | 8 | 0 | 5,520,889 |
| isURL - valid input (pass) | 1,399,125 (±0.89%) | 0.71 | 32 | 0 | 1,053,828 |
| isURL - invalid input (throws) | 449,789 (±0.26%) | 2.22 | 197 | 0 | 339,611 |
| isURL - invalid input (.silent()) | 12,061,343 (±0.36%) | 0.08 | 3 | 0 | 9,083,886 |
| isUUID - valid input (pass) | 19,755,778 (±1.12%) | 0.05 | 3 | 0 | 14,833,431 |
| isUUID - invalid input (throws) | 448,189 (±0.38%) | 2.23 | 145 | 0 | 338,583 |
| isUUID - invalid input (.silent()) | 12,536,665 (±0.89%) | 0.08 | 6 | 0 | 9,429,976 |
| isUndefined - valid input (pass) | 100,942,022 (±0.21%) | 0.01 | 1 | 0 | 75,762,784 |
| isUndefined - invalid input (throws) | 446,685 (±0.37%) | 2.24 | 143 | 0 | 336,742 |
| isUndefined - invalid input (.silent()) | 14,426,291 (±1.42%) | 0.07 | 2 | 0 | 10,840,170 |
| isUppercase - valid input (pass) | 41,685,214 (±0.22%) | 0.02 | 2 | 0 | 31,289,571 |
| isUppercase - invalid input (throws) | 440,894 (±0.90%) | 2.27 | 167 | 0 | 331,947 |
| isUppercase - invalid input (.silent()) | 11,713,745 (±0.22%) | 0.09 | 2 | 0 | 8,811,624 |
| isVATNumber - valid input (pass) | 26,757,921 (±0.08%) | 0.04 | 2 | 0 | 20,091,169 |
| isVATNumber - invalid input (throws) | 445,402 (±0.28%) | 2.25 | 199 | 0 | 335,104 |
| isVATNumber - invalid input (.silent()) | 11,777,819 (±0.25%) | 0.08 | 2 | 0 | 8,846,951 |
| lengthMax - valid input (pass) | 100,469,593 (±0.52%) | 0.01 | 0 | 0 | 75,398,840 |
| lengthMax - invalid input (throws) | 412,607 (±0.16%) | 2.42 | 76 | 0 | 311,640 |
| lengthMax - invalid input (.silent()) | 3,996,091 (±0.32%) | 0.25 | 14 | 0 | 3,007,404 |
| lengthMin - valid input (pass) | 86,865,380 (±0.76%) | 0.01 | 1 | 0 | 65,220,715 |
| lengthMin - invalid input (throws) | 412,792 (±0.63%) | 2.42 | 58 | 0 | 311,751 |
| lengthMin - invalid input (.silent()) | 3,955,110 (±0.08%) | 0.25 | 12 | 0 | 2,973,595 |
| matches - valid input (pass) | 60,551,579 (±0.22%) | 0.02 | 0 | 0 | 45,447,813 |
| matches - invalid input (throws) | 416,317 (±0.36%) | 2.40 | 119 | 0 | 314,157 |
| matches - invalid input (.silent()) | 4,517,783 (±0.19%) | 0.22 | 5 | 0 | 3,403,218 |
| nullable - null input (pass, short-circuits before nested rule) | 105,026,384 (±0.59%) | 0.01 | 0 | 0 | 78,847,020 |
| nullable - defined valid input (pass, delegates to nested rule) | 95,904,899 (±0.13%) | 0.01 | 1 | 0 | 71,966,116 |
| nullable - defined invalid input (throws from nested rule) | 451,212 (±0.18%) | 2.22 | 145 | 0 | 340,494 |
| oneOf - simple union, matches 1st rule (pass) | 28,056,195 (±0.21%) | 0.04 | 6 | 7 | 21,054,026 |
| oneOf - simple union, matches 2nd (last) rule (pass) | 19,646,389 (±0.25%) | 0.05 | 7 | 0 | 14,752,464 |
| oneOf - simple union, no rule matches (throws) | 431,238 (±1.15%) | 2.32 | 32 | 0 | 324,688 |
| oneOf - simple union, no rule matches (.silent()) | 8,658,277 (±0.16%) | 0.12 | 7 | 0 | 6,516,531 |
| oneOf - discriminated, matches 1st branch (pass) | 7,758,348 (±0.19%) | 0.13 | 8 | 0 | 5,828,263 |
| oneOf - discriminated, matches 2nd (last) branch (pass) | 6,507,290 (±0.37%) | 0.15 | 26 | 51 | 4,891,525 |
| oneOf - discriminated, no branch matches (throws) | 431,793 (±0.22%) | 2.32 | 729 | 0 | 326,180 |
| optional - undefined input (pass, short-circuits before nested rule) | 117,759,736 (±0.72%) | 0.01 | 3 | 0 | 88,390,717 |
| optional - defined valid input (pass, delegates to nested rule) | 75,039,077 (±0.20%) | 0.01 | 0 | 0 | 56,328,261 |
| optional - defined invalid input (throws from nested rule) | 448,033 (±0.37%) | 2.23 | 145 | 0 | 337,722 |
| pipe - 1 step - valid (pass) | 60,714,494 (±0.91%) | 0.02 | 1 | 0 | 45,604,227 |
| pipe - 2 steps - valid (pass) | 45,484,741 (±0.34%) | 0.02 | 4 | 0 | 34,154,362 |
| pipe - 3 steps - valid (pass) | 34,945,100 (±0.28%) | 0.03 | 1 | 0 | 26,258,400 |
| pipe - 2 steps - invalid, fails on step 2 (throws) | 447,090 (±0.19%) | 2.24 | 229 | 0 | 337,527 |
| pipe - 2 steps - invalid, fails on step 2 (.silent()) | 11,323,458 (±0.21%) | 0.09 | 1 | 0 | 8,514,396 |
| pipe - returnIndex option - valid (pass) | 43,467,430 (±0.33%) | 0.02 | 5 | 0 | 32,618,784 |
| range - number, valid input (pass) | 108,452,088 (±0.39%) | 0.01 | 0 | 0 | 81,422,951 |
| range - number, invalid input (throws) | 451,993 (±0.33%) | 2.21 | 175 | 0 | 341,172 |
| range - number, invalid input (.silent()) | 15,514,179 (±0.55%) | 0.06 | 0 | 0 | 11,676,752 |
| required - defined valid input (pass, delegates to nested rule) | 74,331,085 (±0.24%) | 0.01 | 3 | 0 | 55,773,894 |
| required - undefined input (throws immediately) | 440,335 (±0.75%) | 2.27 | 157 | 0 | 331,254 |
| required - undefined input with a default (pass) | 72,062,401 (±0.56%) | 0.01 | 0 | 0 | 54,075,164 |
| stringReplace - string input (pass) | 22,158,869 (±0.38%) | 0.05 | 15 | 0 | 16,642,587 |
| stringReplace - null input (pass through unchanged) | 104,736,717 (±0.47%) | 0.01 | 0 | 0 | 78,588,840 |
| stringSplit - string input (pass) | 38,609,964 (±0.40%) | 0.03 | 7 | 0 | 29,013,224 |
| stringSplit - null input (pass through unchanged) | 105,719,170 (±0.42%) | 0.01 | 1 | 0 | 79,349,472 |
| trim - string input (pass) | 64,846,368 (±0.39%) | 0.02 | 1 | 0 | 48,666,070 |
| trim - null input (pass through unchanged) | 106,445,377 (±0.12%) | 0.01 | 1 | 0 | 79,872,000 |
| trimEnd - string input (pass) | 68,420,934 (±0.33%) | 0.01 | 2 | 0 | 51,372,504 |
| trimStart - string input (pass) | 67,149,089 (±0.94%) | 0.01 | 4 | 0 | 50,416,773 |
