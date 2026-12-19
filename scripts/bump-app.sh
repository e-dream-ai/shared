#!/usr/bin/env bash
# Moves an app to the latest build/main of this library: the lockfile, and the
# versions of the peers in package.json when they changed. Installs nothing and
# runs no dependency scripts.
#
# Usage: bump-app.sh <app folder> <package.json of the build>
set -euo pipefail

BUILD="$(realpath "$2")"
cd "$1"

jq --slurpfile build "$BUILD" '
  $build[0].peerDependencies as $peers
  | .dependencies |= with_entries(.value = ($peers[.key] // .value))
' package.json > package.json.new
# Keep the file as it is when only its formatting would change.
if [ "$(jq -S . package.json)" = "$(jq -S . package.json.new)" ]; then
  rm package.json.new
else
  mv package.json.new package.json
fi

# One step: the old build and the new one may need different peer versions.
pnpm update @infinidream/shared --lockfile-only

WANTED="$(jq -r .version "$BUILD")"
if ! grep -qF "version: $WANTED" pnpm-lock.yaml; then
  echo "::error::The lockfile does not have $WANTED of shared"
  exit 1
fi
