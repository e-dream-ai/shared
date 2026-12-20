# AGENTS.md

Guidance for coding agents working in this repository.

## What this is

`@infinidream/shared`, the library both infinidream web apps install, compiled, from its build branches on GitHub: the main app (`e-dream-ai/frontend`) and studio (`e-dream-ai/studio`). It holds the API hooks, auth, socket, providers, UI components, styles and the strings its own code reads.

## Commands

```bash
pnpm install
pnpm lint            # ESLint
pnpm type-check      # tsc --noEmit
pnpm prettier:check  # formatting
pnpm test            # vitest
pnpm test:coverage   # vitest with coverage; details in coverage/index.html
pnpm build           # tsc + tsc-alias, src -> dist
pnpm check:package   # publint + Are The Types Wrong on the packed package
pnpm check:peers     # peer versions are exact, match devDependencies, and fit together
pnpm run check       # check:peers, lint, type-check, prettier:check, test and check:package in one go
```

CI (`.github/workflows/ci.yml`) runs them on every pull request. A commit hook runs ESLint and Prettier on staged files.

## Layout and rules

- Source is in `src/`, in these folders: `api`, `client`, `components`, `config`, `constants`, `context`, `hooks`, `i18n`, `icons`, `schemas`, `styles`, `telemetry`, `types`, `utils`.
- Apps import modules by deep path, for example `@infinidream/shared/api/auth/useLogout`. The `exports` field maps `./*` to `dist/*.js` and `dist/*.d.ts`. Do not add barrel or `index.ts` files.
- Inside the library, import from other folders with the `@/` alias (`@/hooks/useAuth`, which is `src/hooks/useAuth`) and from the same folder with `./`, both without a file extension. ESLint reports a `../` import. TypeScript does not rewrite aliases, so the build runs `tsc-alias` after `tsc`: it turns `@/` imports into relative paths and adds `.js` to every relative import in `dist`, in the `.js` and the `.d.ts` files. That keeps the compiled files loadable by Node (an app's vitest loads this package through Node, not through Vite). The JSON import uses `with { type: "json" }` for the same reason.
- `verbatimModuleSyntax` is on: type-only imports must use `import type`. `noUncheckedIndexedAccess` is on: `list[i]` and `record[key]` are `T | undefined`; narrow them, do not use `!`.
- ESLint also runs two type-aware rules in `src`: `no-floating-promises` (await a promise, or mark it with `void` when it is not awaited on purpose) and `no-misused-promises`.
- A default import of a CommonJS package (`react-ga4`, `@ramonak/react-progress-bar`) goes through `cjsDefault` (`utils/cjs-default.util`). Vite 8 gives an app the package's `module.exports` object for such an import, not its default export, and `cjsDefault` returns the default export in both cases.
- **pnpm settings** (dependency overrides, the trust policy, peer dependency rules) are in `pnpm-workspace.yaml`, not in `package.json`. pnpm waits a day before it installs a newly published version of a package. `trustPolicy: no-downgrade` refuses a version published with weaker provenance than an earlier version of the same package; `trustPolicyExclude` lists the exceptions that were checked by hand. Each override only raises the versions of one package that have a security advisory; `pnpm audit --fix` adds them.
- **Node:** `devEngines.runtime` in `package.json` makes pnpm download Node 26 and run the scripts with it, whatever Node is installed. The lockfile holds the exact version. npm and `npx` do not download it and stop with `EBADDEVENGINES` on any other Node version, so run tools with `pnpm exec <tool>`; the commit hook does.
- The library never reads `import.meta.env`. Anything environment-specific comes from the app: URLs, version, environment and the image encoding worker through `configureShared()` (`config/shared-config`), telemetry keys as `startTelemetry()` options.
- Libraries that hold app-wide state or React context are peer dependencies: React, React DOM, styled-components, React Query, React Router, i18next, react-i18next, react-toastify, Zod, `@bugsnag/js` and react-ga4. Everything else the library imports is a normal dependency. Peers are exact versions, the same in `devDependencies` here and in both apps, so the library is tested with what the apps ship; `pnpm check:peers` checks it. Upgrade a peer here first; each app then takes the new build and the new version in one pull request. `autoInstallPeers` is off, so a package that needs an undeclared peer fails the install. `@bugsnag/js` and react-ga4 are optional peers, needed only by an app that calls `startTelemetry()`. The apps use the peer list for `resolve.dedupe` when they run with `SHARED_LOCAL=1`.
- The image encoding worker (`utils/image-encode/image-encode.worker`) is created by the app, which imports it with Vite's `?worker` suffix and passes `createImageEncodeWorker` to `configureShared()`. Do not add `new URL(..., import.meta.url)` or `new Worker()` to library code: a URL relative to a file breaks when the app's Vite pre-bundles this package. Without a worker factory, `encodeImageForUpload` returns the file unchanged.
- `types/styled-theme.ts` extends styled-components' `DefaultTheme`. Apps import it from a declaration file to type `props.theme`.
- `types/styled-react-modal.d.ts` replaces the community typings, which target styled-components 5. It is only used inside the library.
- Translations read by library code live in `src/i18n/en.json`. `initI18n(appStrings)` merges them over the app's strings.

## Conventions

- **Bootstrap:** an app calls `configureShared()`, `initI18n()` and `startTelemetry()` in its entry file, then renders `StyledProvider`, `ToastRoot` and `SharedProviders`. `SharedProviders` owns the order of the query client, auth, modal root, permissions, socket, desktop presence and job progress providers; the app passes `onLogin`, `onLogoutSuccess`, `onUnauthorized`, `listQueryKeys` and `mainAppOrigin`.
- **React Query 5:** hooks take one options object. `isPending` is true while there is no data, including for disabled queries. Use `placeholderData: keepPreviousData`. Queries have no `onSuccess`/`onError`; react to data in an effect.
- **Query keys:** build them with the factories in `api/*/*.keys.ts`. Keep each key's first element unchanged; job progress invalidates by it.
- **Job tracking:** editors follow renders with `useJobTracking` (`hooks/useJobTracking`). Do not add another `JOB_PROGRESS_EVENT` listener.
- **Infinite queries:** use `usePagedInfiniteQuery` and `nextPageByCount` from `api/shared/pagination`.
- **Playlist mutations:** item and keyframe mutations invalidate their own queries through `invalidatePlaylistContents` (`api/playlist/playlist.cache`).
- **Links to main-app pages:** use `MainAppLink`, not React Router's `Link`.
- **401 handling:** `useHttpInterceptors` logs the user out on any 401, except requests sent with `skipUnauthorizedHandler: true`.
- **styled-components 6:** pseudo-selectors need `&`. `StyledProvider` supplies the theme, the global style, v5-style prop filtering and vendor prefixes.
- **Refs:** pass `ref` as a normal prop; do not add `forwardRef` components.
- **Forms:** reuse the helpers in `schemas/form-fields.ts`. In Zod 4 pass a message as the second argument or as `error`.
- **Toasts:** `react-toastify` 11 injects its own stylesheet; do not import its CSS.
- **Tests:** a test sits next to its file. A test of a hook or component that needs a DOM starts with `// @vitest-environment jsdom` and uses `@testing-library/react`. `testing/fake-api` answers `axiosClient` requests without a network, so the interceptors still run; `testing/fake-socket` stands in for a socket. The build leaves `src/testing` out.

## Build branches

`.github/workflows/build-branch.yml` runs on every push to `main` and to a branch with a slash in its name, except `build/**` and `dependabot/**`. A branch without a slash is not built, because git cannot hold both `build/hotfix` and `build/hotfix/xyz`. It compiles the branch and commits `dist`, `LICENSE` and a `package.json` without scripts or devDependencies (`scripts/write-build-package.mjs`) to `build/<branch>`. Apps install `github:e-dream-ai/shared#build/main`, and their lockfiles pin the build commit. `main` and `hotfix/*` must pass `pnpm run check` before their build is pushed; other branches only have to compile. `publish.yml` runs the same script, so add a new check to it in `package.json`, not to one workflow. The job that can write to the repo runs no repo or dependency code: it copies only `dist`, `LICENSE` and `package.json` from the artifact and stops if the artifact holds a hidden file. It pushes only while the commit it built is still the head of the source branch, so running an old run again cannot put an older build on top. Never force-push a build branch: lockfiles point at its earlier commits. README.md describes trying a branch in an app and production hotfixes.

`.github/workflows/bump-apps.yml` runs after a successful `build branch` run on `main`, or by hand. For each app it runs `scripts/bump-app.sh`, which takes the latest `build/main` into the lockfile and copies changed peer versions into `package.json`, without installing anything. Then it pushes `bump/shared` in the app, opens a pull request into `stage` and turns on auto-merge. It force-pushes that branch, so do not add commits to it. It signs in as the `infinidream-shared-bump` GitHub App (variable `BUMP_APP_CLIENT_ID`, secret `BUMP_APP_PRIVATE_KEY`), because a pull request opened with the workflow's own token would not start the app's checks. The app's token is created only after the script has run.

## Releasing to npm

npm is for outside users; our own apps use the build branches. A merge to `main` does not publish. `.github/workflows/publish.yml` is run by hand (`workflow_dispatch`), on `main`: `pnpm run check`, then `scripts/next-version.mjs` computes the next patch version from what is published on npm for the major and minor in `package.json`, then `npm publish` with npm trusted publishing (no token), then a GitHub release tagged `vX.Y.Z`. The workflow has two jobs: `package` installs, checks and packs the tarball with read-only permissions, and `publish` only downloads that tarball and publishes it, so the job that can publish never runs dependency or repo scripts. It only runs for `main`. The bumped version is not committed back; `package.json` keeps only the major and minor, and the git tags and npm are the record of what was released. For a new minor or major, edit the version in `package.json`.
