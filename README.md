# @infinidream/shared

Code shared by the infinidream web apps ([frontend](https://github.com/e-dream-ai/frontend) and [studio](https://github.com/e-dream-ai/studio)): API hooks, auth, the socket connection, providers, UI components, styles and translations.

It is published to npm as compiled ES modules with type declarations, for apps built with Vite and React 19.

## Install

```bash
pnpm add @infinidream/shared
```

The app must also install the peer dependencies listed in `package.json` (React, React DOM, styled-components, React Query, React Router, i18next, react-i18next, react-toastify, Zod, Bugsnag and react-ga4). They are peers so the app and the library share one copy of each, at exactly the version listed.

## Use in an app

Import modules by their path, there is no root entry:

```ts
import { SharedProviders } from "@infinidream/shared/context/shared-providers";
import { useAuth } from "@infinidream/shared/hooks/useAuth";
```

Start the library in the app's entry file, before rendering:

```tsx
import { configureShared } from "@infinidream/shared/config/shared-config";
import ImageEncodeWorker from "@infinidream/shared/utils/image-encode/image-encode.worker?worker";
import { initI18n } from "@infinidream/shared/i18n/init-i18n";
import { startTelemetry } from "@infinidream/shared/telemetry/telemetry";

configureShared({
  apiUrl: import.meta.env.VITE_BACKEND_URL,
  socketUrl: import.meta.env.VITE_SOCKET_URL,
  clientVersion: import.meta.env.VITE_COMMIT_REF,
  environment: "production",
  createImageEncodeWorker: () => new ImageEncodeWorker(),
});
initI18n(appStrings);
const ErrorBoundary = startTelemetry({
  bugsnagApiKey: "...",
  gaMeasurementId: "...",
  gtmId: "...",
});
```

Then render `StyledProvider`, `ToastRoot` and `SharedProviders` around the app.

`createImageEncodeWorker` lets the library resize images and convert them to WebP in a worker before uploading. The app creates the worker, here with Vite's `?worker` import, so the library never builds a worker URL itself and Vite can pre-bundle it like any other dependency. Without it, images are uploaded as they are.

Two more things the app needs:

- **Theme typing.** Add a declaration file to the app's `src`, for example `src/styled-theme.d.ts`, containing `import "@infinidream/shared/types/styled-theme";`. It types `props.theme` in the app's own styled components.
- **Vite.** Set `worker: { format: "es" }`, because the image encoding worker loads its WebP encoder with a dynamic import. Keep `@jsquash/webp` out of dependency pre-bundling (`optimizeDeps: { exclude: ["@jsquash/webp"] }`), as jSquash asks. The library itself needs no Vite settings.

## Develop

```bash
pnpm install
pnpm test            # vitest
pnpm type-check
pnpm lint
pnpm build           # compiles src to dist
pnpm check:package   # checks the packed package with publint and Are The Types Wrong
pnpm check:peers     # checks that the peer versions are exact, installed and compatible
pnpm run check       # every check above except the build, as CI runs them before a build of main
```

Inside `src`, import from other folders with the `@/` alias (`@/hooks/useAuth`) and from the same folder with `./`. The build rewrites both to relative paths ending in `.js`, so the compiled files also load outside a bundler, for example in an app's tests. ESLint reports a `../` import.

To work on the library and an app together, clone them next to each other, run `pnpm install` in both, and start the app with `SHARED_LOCAL=1 pnpm dev`. The app then reads `../shared/src`, and an edit here shows in the browser by itself.

## Build branches

`frontend` and `studio` install this library from GitHub, not from npm. When you push `main` or a branch with a slash in its name, the `build-branch` workflow compiles it and commits the result to a matching branch:

| You push       | Apps can install    |
| -------------- | ------------------- |
| `main`         | `#build/main`       |
| `feat/xyz`     | `#build/feat/xyz`   |
| `hotfix/xyz`   | `#build/hotfix/xyz` |
| `dependabot/*` | nothing is built    |
| `xyz`          | nothing is built    |

- `main` means reviewed and merged, not in production. The lockfile in each app pins one exact build commit, and that decides what the app runs.
- To try a branch in an app: `pnpm add "github:e-dream-ai/shared#build/feat/xyz"`. The app's CI does not let that be merged.
- Never force-push a build branch, and delete one only when no app branch uses it. Keep `build/main` and `build/hotfix/*`.
- A build is pushed only while its commit is still the head of the branch, so running an old workflow run again never puts older code on top of newer code.
- Give every branch other than `main` a slash in its name. Git cannot hold both `build/hotfix` and `build/hotfix/xyz`, so a branch named `hotfix` would block every later hotfix build.

**Updates reach the apps by themselves.** After `build/main` changes, the `bump apps` workflow opens a pull request into `stage` in `frontend` and `studio`, or updates the one already open, and it merges itself when the app's checks pass. If a change here breaks an app, that pull request fails and later updates wait behind it; fix it with a pull request in the app that has both the update and the app's changes. Production still waits for the app's release from `stage` to `main`.

**Urgent production fix** when `main` has changes that are not ready: branch `hotfix/xyz` from the commit production uses (it is in the version of the installed package, `0.3.0-build.g<commit>`), and open a pull request into the app's `main` that points at `#build/hotfix/xyz`. Then merge the fix into `main` here too. In the app, merge `main` back into `stage` and run `pnpm add "github:e-dream-ai/shared#build/main"` there: the app's CI does not let a release from `stage` keep a hotfix build.

## Release to npm

npm is for outside users. A merge to `main` does not publish; when they need a new version, run the `publish` workflow on `main`, from the Actions tab or with `gh workflow run publish.yml`. Nobody bumps the patch version by hand for that.

- The `publish` workflow runs the checks, takes the highest published `x.y.*` version for the `x.y` in `package.json`, adds one, publishes it and creates a GitHub release with that tag (`v0.1.7`).
- The version in `package.json` only carries the major and minor number. For a new minor or major version, change it there, for example to `0.2.0`; the next release publishes exactly that, and patches continue from it.

## License

[AGPL-3.0](LICENSE)
