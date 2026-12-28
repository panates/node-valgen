import { iif, isNumber, isString } from 'valgen';
import type { BenchCase } from '../harness.js';

// A check that does not hold is a normal outcome of iif, so both branches
// should cost about the same.
const rule = iif(isString, isString, isNumber);

export const cases: BenchCase[] = [
  {
    name: 'iif - check holds (pass)',
    fn: () => {
      rule('a');
    },
  },
  {
    name: 'iif - check does not hold (pass)',
    fn: () => {
      rule(5);
    },
  },
];
