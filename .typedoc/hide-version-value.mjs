// The release bumps `version` in src/constants.ts. If its value were in docs/api, every release
// would leave the committed reference out of date and fail the CI check that compares it with a
// fresh build. The page shows it as a `string`, with its TSDoc and without the value.
import { Converter, IntrinsicType, ReflectionKind } from 'typedoc';

export function load(app) {
  app.converter.on(Converter.EVENT_RESOLVE_BEGIN, context => {
    for (const reflection of context.project.getReflectionsByKind(
      ReflectionKind.Variable,
    )) {
      if (
        reflection.name === 'version' &&
        reflection.parent === context.project
      ) {
        reflection.defaultValue = undefined;
        reflection.type = new IntrinsicType('string');
      }
    }
  });
}
