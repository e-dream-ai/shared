# AGENTS.md

Guidance for coding agents working in this repository.

## What this is

`@infinidream/shared`, the library both infinidream web apps install from npm: the main app (`e-dream-ai/frontend`) and studio (`e-dream-ai/studio`). It holds the API hooks, auth, socket, providers, UI components, styles and the strings its own code reads.

## Commands

```bash
pnpm install
pnpm lint            # ESLint
pnpm type-check      # tsc --noEmit
pnpm prettier:check  # formatting
pnpm test            # vitest
pnpm build           # tsc + tsc-alias, src -> dist
pnpm check:package   # publint + Are The Types Wrong on the packed package
```

CI (`.github/workflows/ci.yml`) runs them on every pull request. A commit hook runs ESLint and Prettier on staged files.

## Layout and rules

- Source is in `src/`, in these folders: `api`, `client`, `components`, `config`, `constants`, `context`, `hooks`, `i18n`, `icons`, `schemas`, `styles`, `telemetry`, `types`, `utils`.
- Apps import modules by deep path, for example `@infinidream/shared/api/auth/useLogout`. The `exports` field maps `./*` to `dist/*.js` and `dist/*.d.ts`. Do not add barrel or `index.ts` files.
- Inside the library, import from other folders with the `@/` alias (`@/hooks/useAuth`, which is `src/hooks/useAuth`) and from the same folder with `./`, both without a file extension. ESLint reports a `../` import. TypeScript does not rewrite aliases, so the build runs `tsc-alias` after `tsc`: it turns `@/` imports into relative paths and adds `.js` to every relative import in `dist`, in the `.js` and the `.d.ts` files. That keeps the compiled files loadable by Node (an app's vitest loads this package through Node, not through Vite). The JSON import uses `with { type: "json" }` for the same reason.
- `verbatimModuleSyntax` is on: type-only imports must use `import type`.
- The library never reads `import.meta.env`. Anything environment-specific comes from the app: URLs, version and environment through `configureShared()` (`config/shared-config`), telemetry keys as `startTelemetry()` options.
- Libraries that hold app-wide state or React context are peer dependencies: React, styled-components, React Query, React Router, i18next, react-i18next, react-toastify, Zod, `@bugsnag/js` and react-ga4. Everything else the library imports is a normal dependency. Peer ranges cover the whole major version; `@bugsnag/js` and react-ga4 are optional peers, needed only by an app that calls `startTelemetry()`. Keep the peer list in `devDependencies` too, so the library builds and tests on its own.
- The image encoding worker is created with `new URL("./image-encode.worker", import.meta.url)`, without a file extension, so the app's Vite finds the `.js` file in `dist` (the build does not rewrite paths inside `new URL()`). Apps exclude this package from Vite's dependency pre-bundling and list its dependencies in `optimizeDeps.include` instead, because some are CommonJS (see the README). A new CommonJS dependency is covered automatically when the app builds that list from this package's `package.json`.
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

## Releasing

Every push to `main` that touches `src`, `package.json`, the lockfile or a tsconfig runs `.github/workflows/publish.yml`: checks, then `scripts/next-version.mjs` computes the next patch version from what is published on npm for the major and minor in `package.json`, then `npm publish` with npm trusted publishing (no token), then a GitHub release tagged `vX.Y.Z`. The workflow has two jobs: `package` installs, checks and packs the tarball with read-only permissions, and `publish` only downloads that tarball and publishes it, so the job that can publish never runs dependency or repo scripts. It only runs for `main`. The bumped version is not committed back; `package.json` keeps only the major and minor, and the git tags and npm are the record of what was released. For a new minor or major, edit the version in `package.json`. Apps pin an exact version and take a new one with `pnpm up @infinidream/shared --latest`.
