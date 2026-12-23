<div align="center">

<h1>Fetch Result Please!</h1>

<h3><code>const result = await fetchRP(api.$fetch())</code></h3>
<img src="./branding.svg" alt="Project's branding image" width="320"/>

</div>

# fetch-result-please ![TypeScript heart icon](https://img.shields.io/badge/♡-%23007ACC.svg?logo=typescript&logoColor=white)

[![npm version][npm-version-src]][npm-version-href]
[![npm downloads][npm-downloads-src]][npm-downloads-href]
[![Codecov][codecov-src]][codecov-href]
[![Bundlejs][bundlejs-src]][bundlejs-href]

* [fetch-result-please ](#fetch-result-please-)
  * [Overview](#overview)
  * [Features](#features)
  * [Usage](#usage)
    * [Install package](#install-package)
    * [Import and use](#import-and-use)
  * [Releasing](#releasing)
  * [Credits](#credits)
  * [License](#license)

## Overview

**fetch-result-please** helps you get a consumable result from a fetch call with a helper, and a few other features :) (feel free to raise requests).

Note: `fetch-result-please` focuses on being a minimal, helper function that you can just add-in to your existing fetch calls, if you're building things from scratch, it is recommended that you check out and use a proper custom fetch implementation like [`ofetch`](https://github.com/unjs/ofetch), [`ky`](https://github.com/sindresorhus/ky), [`up-fetch`](https://github.com/L-Blondy/up-fetch), etc.

## Features

+ 👌 Smartly parses and return the consumable result from a fetch `Response`.
+ 🧐 *Submit your feature requests, I'll take a look if it fits the scope*

## Usage

### Install package

```sh
# npm
npm install fetch-result-please

# bun
bun add fetch-result-please

# pnpm
pnpm install fetch-result-please
```

### Import and use

```ts
// ESM
import { fetchRP } from 'fetch-result-please'

const fetchTodo = () => fetch('https://jsonplaceholder.typicode.com/todos/1')

const result: { id: number } = await fetchRP(fetchTodo())

// To force a specific response type, pass in `detectResponseType`:
const blobResult: Blob = await fetchRP(fetchTodo(), { detectResponseType: () => 'blob' })
```

Media type detection ignores case and parameters, so `Text/Plain; charset=UTF-8` returns a string. Structured XML types such as `image/svg+xml` also return strings. Parsing consumes the body without adding or overwriting response properties.

A non-ok response rejects with a `DetailedError`: `statusCode` holds the status and `detail.data` the parsed body. If the body cannot be read, `detail.data` is `undefined` and `cause` holds the reason. An `AbortError` or `TimeoutError` while the body is read is rethrown. A custom abort reason becomes `cause`.

## Releasing

Run `pnpm install` before checking a version locally. Use a higher SemVer without a leading `v` or build metadata. For example, `1.0.0-rc.10` follows `1.0.0-rc.2`.

Prereleases are marked on GitHub and published to npm under `next`, leaving `latest` unchanged.

If npm publication fails after the GitHub release, check npm for the exact version and any pending approvals. Once you confirm the upload failed, dispatch **Release** on `main` with the same version and **publish-only**. Select **dry-run** as well to check the retry without uploading. Only the release workflow and repository URL may differ from the tag.

Releases are version-first and manual. Go to **Actions → Release → Run workflow**, enter the version to ship (without a leading `v`, e.g. `0.3.0`) and run it. The workflow:

1. checks the version is greater than `package.json`'s current one,
2. installs, lints, type-checks and tests, then builds,
3. lets [changelogen](https://github.com/unjs/changelogen) derive `CHANGELOG.md` from conventional commits, bump `package.json`, commit and tag `v<version>`,
4. pushes the commit and tag and creates the matching GitHub release,
5. publishes to npm with provenance via OIDC trusted publishing (no token).

The `dry-run` input stops before step 4. A pushed tag publishes nothing — only a workflow run does.

To preview locally, use `pnpm run release:preview`; to validate a version against `package.json`, use `pnpm run release:check 0.3.0`.

One-time setup: publish the package once by hand, then on npmjs.com go to the package's **Settings → Trusted Publisher** and add this repository with the workflow filename `release.yml`.

## Credits

Codes are borrowed from [unjs/ofetch](https://github.com/unjs/ofetch), I highly recommend you to try use it first if it's viable for your usecase, `fetch-result-please` focuses more to enhance your existing fetch calls fast, especially in cases where it's wonky or not possible to use a custom fetch implementation directly.

## License

[![License][license-src]][license-href]

<!-- Badges -->

[npm-version-src]: https://img.shields.io/npm/v/fetch-result-please?labelColor=18181B&color=F0DB4F
[npm-version-href]: https://npmjs.com/package/fetch-result-please
[npm-downloads-src]: https://img.shields.io/npm/dm/fetch-result-please?labelColor=18181B&color=F0DB4F
[npm-downloads-href]: https://npmjs.com/package/fetch-result-please
[codecov-src]: https://img.shields.io/codecov/c/gh/namesmt/fetch-result-please/main?labelColor=18181B&color=F0DB4F
[codecov-href]: https://codecov.io/gh/namesmt/fetch-result-please
[license-src]: https://img.shields.io/github/license/namesmt/fetch-result-please.svg?labelColor=18181B&color=F0DB4F
[license-href]: https://github.com/namesmt/fetch-result-please/blob/main/LICENSE
[bundlejs-src]: https://img.shields.io/bundlejs/size/fetch-result-please?labelColor=18181B&color=F0DB4F
[bundlejs-href]: https://bundlejs.com/?q=fetch-result-please
[jsDocs-src]: https://img.shields.io/badge/Check_out-jsDocs.io---?labelColor=18181B&color=F0DB4F
[jsDocs-href]: https://www.jsdocs.io/package/fetch-result-please
