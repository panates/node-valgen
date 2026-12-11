# VALGEN

Fast runtime type validator, converter and io (encoding/decoding) library for TypeScript and
JavaScript.

[![NPM Version][npm-image]][npm-url]
[![NPM Downloads][downloads-image]][downloads-url]
[![CI Tests][ci-test-image]][ci-test-url]
[![Test Coverage][coveralls-image]][coveralls-url]

- **Composable** - build complex schemas out of small validators with `allOf`, `oneOf`, `pipe`,
  `optional`, `nullable`, `isObject`, `isArray`, ...
- **Coercing** - most rules can convert compatible input (`"42"` -> `42`, `"true"` -> `true`, ...)
  instead of just rejecting it, via the `coerce` option.
- **Two calling conventions** - call a validator directly and catch a `ValidationError`, or use
  `.silent(...)` to get back `{ value }` / `{ errors }` without throwing.
- **Typed** - every validator infers its output type, so a passing call narrows the type of its
  return value.
- **Fast** - the core dispatch path and every rule are covered by a dedicated benchmark suite (see
  [Benchmarking](#benchmarking) below); performance regressions are something this project
  actively measures, not just hopes for.

## Installation

```sh
npm install valgen --save
```

## Quick start

```ts
import { vg, isEmail, ValidationError } from 'valgen';

// Individual, ready-to-use validators
isEmail('a@b.com'); // => 'a@b.com'
isEmail('not-an-email'); // throws ValidationError

// A full object schema, built from composable rules
const userSchema = vg.isObject({
  id: vg.isUUID(),
  email: vg.isEmail(),
  age: vg.optional(vg.pipe([vg.isNumber({ coerce: true }), vg.isGt(0)])),
  role: vg.isEnum(['admin', 'user']),
});

try {
  const user = userSchema({
    id: 'e6a3b1c0-70b6-4a3e-9b34-1e2f2e3d1a11',
    email: 'a@b.com',
    age: '30', // coerced to a number
    role: 'admin',
  });
} catch (e) {
  if (e instanceof ValidationError) {
    console.error(e.issues); // one entry per failing field
  }
}

// Or avoid the try/catch entirely
const result = userSchema.silent({ email: 'not-an-email' });
if (result.errors) {
  // result.errors: ErrorIssue[]
}
```

## Documentation

- **[Guide](https://github.com/panates/node-valgen/blob/main/docs/guide.md)** - the `Validator`
  shape, `.silent()`, pre-built instances vs. factories, `ExecutionOptions`, the error shape,
  composition patterns, and how to write a custom rule.
- **[API reference](https://github.com/panates/node-valgen/blob/main/docs/api/README.md)** -
  every rule and type, generated from the source with TypeDoc: the factories in the
  [`vg` namespace](https://github.com/panates/node-valgen/blob/main/docs/api/valgen/namespaces/vg/README.md)
  and the pre-built instances exported from the package root.

## Scripts

| Command | Description |
|---|---|
| `pnpm test` | Run the test suite (mocha). |
| `pnpm run citest` | Run the test suite with coverage (c8). |
| `pnpm run compile` | Type-check `src` without emitting. |
| `pnpm run docs` | Regenerate the API reference in `docs/api/` with TypeDoc. |
| `pnpm run bench` | Run the benchmark suite (see below). |
| `rman lint` / `rman check` | Lint the repository / check the manifest and circular dependencies. |
| `rman build` | Check, lint, clean, then compile to `build/`. |
| `rman deps` | List outdated dependencies (`-u` to upgrade). |

## Benchmarking

Every validator rule has a dedicated benchmark case measuring throughput (ops/sec) and per-call
memory allocation (heap/RSS), under `benchmark/rules/`.

```sh
# Run every rule
pnpm run bench

# Run one or more rules (case-insensitive, comma-separated, "*" wildcards allowed)
pnpm run bench -- -s isEmail,isURL
pnpm run bench -- -s "is*"
```

Results print to the console as they complete and are also written to [`BENCHMARKS.md`](BENCHMARKS.md)
at the end of the run.

## Node Compatibility

- node `>= 22.0`

### License

[MIT](LICENSE)

[npm-image]: https://img.shields.io/npm/v/valgen
[npm-url]: https://npmjs.org/package/valgen
[downloads-image]: https://img.shields.io/npm/dm/valgen.svg
[downloads-url]: https://npmjs.org/package/valgen
[ci-test-image]: https://github.com/panates/node-valgen/actions/workflows/test.yml/badge.svg
[ci-test-url]: https://github.com/panates/node-valgen/actions/workflows/test.yml
[coveralls-image]: https://img.shields.io/coveralls/panates/node-valgen/dev.svg
[coveralls-url]: https://coveralls.io/r/panates/node-valgen
