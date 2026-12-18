# css-modules-content-mapper

## 1.0.1

### Patch Changes

- [#34](https://github.com/remcohaszing/css-modules-content-mapper/pull/34) [`b6850d0`](https://github.com/remcohaszing/css-modules-content-mapper/commit/b6850d031c86e78b8b70e9c0bfd2df3b9fb23138) - Republish previous release, as that version number was unavailable on npm.

## 1.0.0

### Major Changes

- [#33](https://github.com/remcohaszing/css-modules-content-mapper/pull/33) [`f00f263`](https://github.com/remcohaszing/css-modules-content-mapper/commit/f00f2638ce422c5a774dbb46461c5e7153fe546a) - Mark as stable.

### Patch Changes

- [#30](https://github.com/remcohaszing/css-modules-content-mapper/pull/30) [`7ab08a0`](https://github.com/remcohaszing/css-modules-content-mapper/commit/7ab08a0c3ece0d6cc47328a90e6d078e1c367d32) - Expose `package.json` via package exports.

## 0.6.0

### Minor Changes

- [#22](https://github.com/remcohaszing/css-modules-content-mapper/pull/22) [`c92f28c`](https://github.com/remcohaszing/css-modules-content-mapper/commit/c92f28c3477432e0ec59e55064c79cccff27e9ce) - Declare the default file extensions in the package manifest, so `extensions` can be omitted from `tsconfig.json`.

### Patch Changes

- [#24](https://github.com/remcohaszing/css-modules-content-mapper/pull/24) [`f7b21d9`](https://github.com/remcohaszing/css-modules-content-mapper/commit/f7b21d98a54ab0c996b0a6e1daf57616466f331a) - Export class and ID names from `@scope` preludes.

## 0.5.0

### Minor Changes

- [#20](https://github.com/remcohaszing/css-modules-content-mapper/pull/20) [`ae740f4`](https://github.com/remcohaszing/css-modules-content-mapper/commit/ae740f4290939262dfb4e543878e59a9ffff8203) - Export `@keyframes` names, `:export` keys, and `@value` names.

## 0.4.0

### Minor Changes

- [`9caf4c8`](https://github.com/remcohaszing/css-modules-content-mapper/commit/9caf4c815559064ee61679d9c23e0cbcbdabc217) - Use ESM-style exports. CJS-style exports don’t work well with content mappers in many situations.

## 0.3.0

### Minor Changes

- [#6](https://github.com/remcohaszing/css-modules-content-mapper/pull/6) [`421c9e8`](https://github.com/remcohaszing/css-modules-content-mapper/commit/421c9e85d8c316c99aa212903380b11475c533af) - Export `createBraceSyntax` and `isInLineComment`, so preprocessor adapters can share syntax rules. Allow `preprocess` to return a promise, add the optional `findTokenStart` syntax rule, and report invalid source maps as diagnostics instead of failing the request.

- [#5](https://github.com/remcohaszing/css-modules-content-mapper/pull/5) [`fe8dcfa`](https://github.com/remcohaszing/css-modules-content-mapper/commit/fe8dcfac11ad596f7f84c390563f28f66c702f15) - Support preprocessor adapters (`preprocess`, `validateOptions`, `dispose`), and report invalid `localsConvention` options in TypeScript’s style.

### Patch Changes

- [`b5fc148`](https://github.com/remcohaszing/css-modules-content-mapper/commit/b5fc14808bd4b5c9ed1be125f54543cc3262cf62) - Expose a programmatic interface.

- [`90deae1`](https://github.com/remcohaszing/css-modules-content-mapper/commit/90deae1387ccbe1beb463c33a98343d96ca09da1) - Enable the references feature for export span mappings.
