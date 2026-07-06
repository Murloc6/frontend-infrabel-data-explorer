# AGENTS.md

Guidance for AI coding agents working in this repository (`frontend-infrabel-data-explorer`,
an Ember.js Octane app for exploring Infrabel data, including geographic/map views).

## Project overview

- **Framework**: Ember.js ~5.12, Octane edition, using Glimmer components + `@glimmer/tracking`.
- **Build**: Embroider via `@embroider/webpack` (the `Webpack` packager) and `@embroider/compat`. See `ember-cli-build.js`.
  - Do **not** swap in `@embroider/vite` without also aligning `@embroider/core` to a version that
    exports `ModuleRequest` at runtime (the unstable Embroider monotag, or embroider v4+). The
    published stable `@embroider/core@3.5.10` only runtime-exports `Resolver`, not `ModuleRequest`,
    so an ESM import of `ModuleRequest` from `@embroider/core` (which `@embroider/vite` does) breaks
    `ember serve`/`ember build` with `The requested module '@embroider/core' does not provide an
    export named 'ModuleRequest'`.
  - `allowUnsafeDynamicComponents: true` is enabled.
  - Sass (`scss`) is used via `ember-cli-sass`.
  - `fingerprint.exclude` lists Leaflet image assets — keep those excluded when adding new Leaflet assets.
- **Data layer**: `ember-data` ~5.3 with a JSON:API adapter/serializer (`app/adapters/application.js`,
  `app/serializers/application.js`). HTTP via `ember-fetch`.
- **Map UI**: `ember-leaflet` + `leaflet` (route images live under fingerprint exclusions).
- **Tables**: `ember-data-table`, installed from a **local file path**
  (`file:../../../redpencil/ember-data-table`) — `npm install` resolves that relative path; do not
  "upgrade" it to a registry version unless asked.
  - **Peer-dep caveat**: the local `ember-data-table` subtree pulls stale copies of some Ember
    peers (currently `@ember/test-helpers@2.9.6`) into its own `node_modules`, while the app uses
    `^3.3.1` (`devDependencies`). Embroider refuses to build with the divergent copies — see
    the error link `docs/peer-dependency-resolution-issues.md` in the Embroider repo. The app's
    `package.json#overrides` pins `@ember/test-helpers` to `^3.3.1` for the whole graph so npm
    collapses to one copy. If Embroider later flags a similar conflict for another package
    (e.g. `ember-data`), add it to `overrides` too. After editing `overrides`, regenerate the
    lockfile (`rm -rf node_modules package-lock.json && npm install`) — a stale lockfile will
    re-introduce the duplicates.
  - **`lodash` / `lodash/merge` runtime AMD shim**: the addon does
    `import _ from 'lodash'` and `import merge from 'lodash/merge'` internally. In Embroider
    compat mode those imports get externalized to AMD shims that call `window.require('lodash')`
    / `window.require('lodash/merge')` at runtime, but no AMD modules by those names are
    registered — so the addon's code crashes with
    `Could not find module 'lodash' imported from '(require)'` (and the `lodash/merge` variant).
    `app/app.js` contains `window.define('lodash', …)` and `window.define('lodash/merge', …)`
    calls at module top-level (before `loadInitializers`) that register both AMD modules from a
    single webpack-bundled copy of lodash (`lodash` is in `devDependencies` so Embroider bundles
    the app's own import instead of externalizing it). **Do not remove that block** — it looks
    like dead code but deleting it reintroduces the runtime error. If the addon ever drops its
    lodash imports (or moves to `lodash` in `peerDependencies`), the shim can be removed.
- **Other notable deps**: `tracked-built-ins`, `ember-modifier`, `ember-page-title`,
  `ember-component-css` (component-scoped styles, see below).

## Key commands

- **Start dev server**: `npm run start` (serves at http://localhost:4200)
- **Build for production**: `npm run build`
- **Build for development** (un-minified, no fingerprinting): `npm exec ember build`
- **Lint (all)**: `npm run lint`
- **Lint and fix (all)**: `npm run lint:fix`
- **Run tests**: `npm run test`
  - Note: `npm run test` runs `concurrently "npm:lint" "npm:test:*"` — it **also lints**.
    Don't add a separate lint step when using this command.
- **Run only the Ember test suite**: `npm run test:ember`
- **Run tests in watch mode (browser)**: `npm run test:ember -- --server`
  - Interactive tests at http://localhost:4200/tests
  - CI/dev launch Chrome headless via `testem.js` (`--no-sandbox` under `CI`).

There is **no typecheck command** — the project is plain JavaScript (Babel + decorators).

## Linters (three, run concurrently)

- `lint:js` → ESLint (`eslint . --cache`). Config in `.eslintrc.js`
  (parser `@babel/eslint-parser` with decorator plugin; extends
  `eslint:recommended`, `plugin:ember/recommended`, `plugin:prettier/recommended`).
  Test files (`tests/**/*-test.{js,ts}`) additionally extend `plugin:qunit/recommended`.
- `lint:hbs` → `ember-template-lint .` (config `.template-lintrc.js`, `recommended`).
- `lint:css` → `stylelint "**/*.css"` (config `.stylelintrc.js`).
- Per-language fixers: `npm run lint:js:fix`, `npm run lint:hbs:fix`, `npm run lint:css:fix`.

## Code generation

- Use `npx ember generate <blueprint> <name>` (Ember CLI is a devDependency, no global install assumed).
- Example: `npx ember generate route my-route` or `npx ember generate component my-component`.
- `ember help generate` lists blueprints.

## Repository layout

```
app/
  adapters/        # ember-data adapters (JSON:API by default)
  components/       # Glimmer components. `data-array/` is a POD component (component.js + styles.scss + template.hbs)
  controllers/      # route controllers: geometries, linear-elements, net-elements
  helpers/
  models/           # ember-data models: geometry, linear-element, net-element
  routes/           # routes: geometries, linear-elements, net-elements
  serializers/      # ember-data serializers
  styles/           # global Sass
  templates/        # route + application templates
  router.js         # routes: geometries, linear-elements, net-elements
  app.js
config/             # environment.js, targets.js, optional-features.json
ember-cli-build.js  # Embroider/Vite build config
tests/
  integration/components/  # rendering tests (e.g. data-array-test.js)
  unit/{adapters,controllers,models,routes,serializers}/
  helpers/
testem.js           # Chrome headless config
```

## Conventions

- **Octane style**: native classes, `@tracked` (via `tracked-built-ins` for tracked arrays/maps/etc.),
  `@glimmer/component` (no classic components), angle-bracket invocation in templates.
- **Component-scoped CSS**: `ember-component-css` + `ember-component-sass`. POD components
  (e.g. `app/components/data-array/`) include a `styles.scss` that is auto-namespaced; the
  component exposes the hash via `podNames[...]` and `styleNamespace`
  (see `app/components/data-array/component.js` as the reference pattern).
- **Templates**: `ember-template-lint` `recommended`. Prefer `{{...}}` over `{{get ...}}` when
  native paths work. Respect `prettier` formatting (enforced via `eslint-plugin-prettier`).
- **Decorator support**: enabled in `.eslintrc.js` (`@babel/plugin-proposal-decorators`,
  `decoratorsBeforeExport: true`).
- **EXTEND_PROTOTYPES** is `false` (see `config/environment.js`) — do not extend native prototypes.
- **No TypeScript**: keep new code in JS unless asked otherwise.
- **Routing**: routes register a controller of the same name; data is fetched in the route's
  `model` hook and passed through to the controller/template.

## Prerequisites

- Node.js >= 18 (see `package.json#engines`).
- npm (lockfile `package-lock.json` is committed — use `npm ci`, not `yarn`/`pnpm`).
- Chrome for the test runner (headless in CI; local `--server` opens a real browser).
- Git.

## Deployment

There is no dedicated deploy pipeline in this repo. Production builds are produced with
`npm run build`; the `dist/` directory is the build output. Don't assume a host (e.g. Vercel,
S3) unless one is specified elsewhere.

## Notes

- `dist/` is checked into the working tree; treat it as a build artifact, not a source of truth.
- When adding Leaflet marker/layer image assets, add them to `fingerprint.exclude` in
  `ember-cli-build.js` to avoid broken asset URLs in production builds.
- The README.md largely duplicates the command list above; this file adds repo-specific
  architecture and conventions absent from the README.