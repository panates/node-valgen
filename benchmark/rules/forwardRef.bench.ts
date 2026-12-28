import { forwardRef, isString } from 'valgen';
import type { BenchCase } from '../harness.js';

const rule = forwardRef(() => isString);

export const cases: BenchCase[] = [
  {
    name: 'forwardRef - valid input (pass)',
    fn: () => {
      rule('a');
    },
  },
  {
    name: 'forwardRef - invalid input (throws)',
    fn: () => {
      try {
        rule(5);
      } catch {
        // expected
      }
    },
  },
  {
    name: 'forwardRef - invalid input (.silent())',
    fn: () => {
      rule.silent(5);
    },
  },
];
