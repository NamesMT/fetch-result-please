# Changelog


## v0.2.5

[compare changes](https://github.com/NamesMT/fetch-result-please/compare/v0.2.4...v0.2.5)

### 🩹 Fixes

- Restore the error body in createFetchError after fetchRP ([f5a67c4](https://github.com/NamesMT/fetch-result-please/commit/f5a67c4))
- Keep the HTTP status when an error body cannot be read ([e25a9e6](https://github.com/NamesMT/fetch-result-please/commit/e25a9e6))
- Read bodies from React Native and whatwg-fetch responses ([ea5e387](https://github.com/NamesMT/fetch-result-please/commit/ea5e387))
- Rethrow a timeout while an error body is read ([a8c0974](https://github.com/NamesMT/fetch-result-please/commit/a8c0974))

### 📖 Documentation

- Describe error results and correct the workflow triggers ([ae4dcf8](https://github.com/NamesMT/fetch-result-please/commit/ae4dcf8))
- Correct the Node versions and remove dead pointers ([6c35bd0](https://github.com/NamesMT/fetch-result-please/commit/6c35bd0))

### 🤖 CI

- Check npm provenance metadata and support guarded publish-only retries ([7cb628a](https://github.com/NamesMT/fetch-result-please/commit/7cb628a))
- Run release checks on pull requests and main with read-only permissions ([f20d9f5](https://github.com/NamesMT/fetch-result-please/commit/f20d9f5))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))
- Trung Dang ([@NamesMT](https://github.com/NamesMT))

## v0.2.4

[compare changes](https://github.com/NamesMT/fetch-result-please/compare/v0.2.3...v0.2.4)

### 🩹 Fixes

- Validate release versions and recognize mixed-case media types offline ([9d76233](https://github.com/NamesMT/fetch-result-please/commit/9d76233))
- **release:** Validate notes before pushing the commit and tag atomically ([5a5a134](https://github.com/NamesMT/fetch-result-please/commit/5a5a134))
- Parse XML media types and keep parsed data off Response objects ([54a9d49](https://github.com/NamesMT/fetch-result-please/commit/54a9d49))
- Build distribution files for clean npm and pnpm packs ([2de215d](https://github.com/NamesMT/fetch-result-please/commit/2de215d))
- Mark GitHub prereleases and publish them to npm next ([26eba29](https://github.com/NamesMT/fetch-result-please/commit/26eba29))

### 📖 Documentation

- Add the working-method, conciseness and user-docs rules ([7dcee66](https://github.com/NamesMT/fetch-result-please/commit/7dcee66))
- Make the README rule a preference, not a false description ([9c613b6](https://github.com/NamesMT/fetch-result-please/commit/9c613b6))
- Add the three-tier docs convention ([a7812c4](https://github.com/NamesMT/fetch-result-please/commit/a7812c4))
- **agent:** Canonical section names and order, and the method inline ([342f06d](https://github.com/NamesMT/fetch-result-please/commit/342f06d))
- **agents:** Bound code-comment length, not just its topic ([9d26a2b](https://github.com/NamesMT/fetch-result-please/commit/9d26a2b))
- Re-baseline agent docs onto canonical blocks ([00ebf98](https://github.com/NamesMT/fetch-result-please/commit/00ebf98))

### 🏡 Chore

- **devcontainer:** Migrate pnpm store mount to XDG ~/.local/share/pnpm ([d6a63d5](https://github.com/NamesMT/fetch-result-please/commit/d6a63d5))
- Upgrade pnpm, TypeScript and Vitest and refresh the lockfile ([2a0fc20](https://github.com/NamesMT/fetch-result-please/commit/2a0fc20))

### ✅ Tests

- **release:** Distinguish invalid versions from non-increasing updates ([7e1bbdc](https://github.com/NamesMT/fetch-result-please/commit/7e1bbdc))

### ❤️ Contributors

- Trung Dang ([@NamesMT](https://github.com/NamesMT))
- Codex
- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v0.2.3

[compare changes](https://github.com/NamesMT/fetch-result-please/compare/v0.2.2...v0.2.3)

### 🩹 Fixes

- Use the canonical NamesMT casing in repository URLs for provenance ([afbb666](https://github.com/NamesMT/fetch-result-please/commit/afbb666))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v0.2.2

[compare changes](https://github.com/namesmt/fetch-result-please/compare/v0.2.1...v0.2.2)

### 📖 Documentation

- Add npm metadata and document the package.json key-order rule ([ff6d00d](https://github.com/namesmt/fetch-result-please/commit/ff6d00d))

### 🏡 Chore

- **devcontainer:** Migrate from Alpine (musl) to Arch (glibc) image ([fd558ac](https://github.com/namesmt/fetch-result-please/commit/fd558ac))
- **devcontainer:** Bootstrap pnpm via corepack when missing ([f8852e5](https://github.com/namesmt/fetch-result-please/commit/f8852e5))

### 🤖 CI

- **release:** Dispatch releases by hand and add an AGENTS.md ([af26cc8](https://github.com/namesmt/fetch-result-please/commit/af26cc8))

### ❤️ Contributors

- NamesMT

## v0.2.1

[compare changes](https://github.com/namesmt/fetch-result-please/compare/v0.2.0...v0.2.1)

### 📖 Documentation

- **README:** Update ([063ba46](https://github.com/namesmt/fetch-result-please/commit/063ba46))

### 📦 Build

- Migrate to tsdown with native import maps ([191eb7f](https://github.com/namesmt/fetch-result-please/commit/191eb7f))

### 🏡 Chore

- Update deps ([f621844](https://github.com/namesmt/fetch-result-please/commit/f621844))

### 🤖 CI

- Remove stale turbo leftovers from quickcheck workflow ([699d025](https://github.com/namesmt/fetch-result-please/commit/699d025))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))
- Trung Dang ([@NamesMT](https://github.com/NamesMT))

## v0.2.0


### 🏡 Chore

- Initial MVP ([7998df1](https://github.com/namesmt/fetch-result-please/commit/7998df1))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))

