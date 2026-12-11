// @panates/typedoc-config 1.3.0 sets `sidebar`, an option only docusaurus-plugin-typedoc
// declares, so the plain `typedoc` command stops with "Unknown option 'sidebar'". Declaring it
// here lets the shared file load; the value is unused. Drop this file, and its entry in
// typedoc.json, once the shared config no longer sets the option.
import { ParameterType } from 'typedoc';

export function load(app) {
  app.options.addDeclaration({
    name: 'sidebar',
    help: 'Unused here: declared so the shared @panates/typedoc-config loads.',
    type: ParameterType.Mixed,
    defaultValue: {},
  });
}
