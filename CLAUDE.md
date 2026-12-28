# valgen

valgen is a runtime type validator, converter and encoder/decoder for TypeScript and JavaScript,
published to npm as the single package `valgen` and released with rman.

## Layout

- `src/core`: the validator, its context and `ValidationError`. `src/rules`: the rules, grouped
  into `type-rules`, `format-rules`, `logical-rules` and `utility-rules`. `src/helpers`: small
  shared functions.
- `test/**/*.spec.ts`: mocha tests, run through `@swc-node/register`.
- `benchmark/`: `pnpm run bench` measures the rules; `BENCHMARKS.md` holds the last results.
- `scripts/mobile-phone-locales.mjs`: `pnpm run phone-locales` writes
  `src/helpers/mobile-phone-locales.ts` from the patterns of `@browsery/validator`. Run it after an
  update of that package. An outdated table makes `isMobilePhone` slower, never wrong.
- `docs/guide.md`: the guide, written by hand. `docs/api/`: the API reference, generated from TSDoc
  by TypeDoc (`pnpm run docs`); never edit it by hand.

A handoff note between sessions goes to `.claude/local/handoff.md` (git-ignored); a new session reads it first.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).

## API reference (docs/api/)

`docs/api/` is generated from the TSDoc in `src/` by TypeDoc, with the shared
`@panates/typedoc-config` options (`typedoc.json`). The TSDoc is the only source: a fact a caller
needs goes into the TSDoc, never into a hand-written page.

- After changing any exported declaration or its TSDoc, run `pnpm run docs` and commit
  `docs/api/` in the same commit. CI regenerates it and fails when the committed copy differs, or
  when TypeDoc reports a broken `{@link}` or an exported API that uses an unexported type.
- Every example output in an `@example` (`// => ...`, `// throws ...`) is the real output: run it.
- `docs/guide.md` holds the concepts shared by every rule. Update it by hand when they change.
- `.typedoc/hide-version-value.mjs` shows `version` without its value, so a release does not leave
  `docs/api/` out of date.
- TypeDoc 0.28 needs minimatch 10 (`typedoc>minimatch` override in `pnpm-workspace.yaml`). Drop
  that line once TypeDoc moves to minimatch 11.

## Before every push

Run these in order before any `git push`, and push only if every step passes:

1. `rman deps` - check for newer dependency versions.
2. If it lists any update, `rman deps -u` to apply it.
3. `rman ci` - clean install: deletes `node_modules` and the lockfile and reinstalls from scratch
   (pnpm, per `packageManager`).
4. Checks: `npm run compile`, `rman lint`, `rman check`, `rman build`.
   Then `pnpm run docs`: `docs/api/` must not change (if it does, commit it with the source).
5. Tests: `npm run citest`.
6. Commit any dependency/lockfile changes these produced, then push.

If an upgrade or the clean install breaks a check or a test, stop and report instead of pushing.
