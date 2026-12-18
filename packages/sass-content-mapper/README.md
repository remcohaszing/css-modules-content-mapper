# sass-content-mapper

[![github actions](https://github.com/remcohaszing/css-modules-content-mapper/actions/workflows/ci.yaml/badge.svg)](https://github.com/remcohaszing/css-modules-content-mapper/actions/workflows/ci.yaml)
[![npm version](https://img.shields.io/npm/v/sass-content-mapper)](https://www.npmjs.com/package/sass-content-mapper)
[![npm downloads](https://img.shields.io/npm/dm/sass-content-mapper)](https://www.npmjs.com/package/sass-content-mapper)

A [TypeScript](https://www.typescriptlang.org) content mapper for [Sass](https://sass-lang.com)
[CSS modules](https://github.com/css-modules/css-modules).

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
  - [File extensions](#file-extensions)
- [Exports](#exports)
- [Editor support](#editor-support)
- [Options](#options)
- [Sass syntax](#sass-syntax)
- [Compatibility](#compatibility)
- [Security](#security)
- [License](#license)

## Installation

```sh
npm install sass-content-mapper sass-embedded
```

This content mapper uses the Sass implementation your project already has, so your styles are
compiled with the same version of Sass your build uses, and the types match your build output. It
works with either [`sass-embedded`](https://www.npmjs.com/package/sass-embedded) or
[`sass`](https://www.npmjs.com/package/sass).

If both are installed, `sass-embedded` is used, because it’s significantly faster. In large projects
this makes a noticeable difference to how quickly types update in your editor. Build tools such as
Vite and sass-loader make the same choice.

## Usage

In your `tsconfig.json`, add `sass-content-mapper` to the `contentMappers` array.

```jsonc
{
  "compilerOptions": {
    // …
  },
  "contentMappers": [
    {
      "package": "sass-content-mapper",
      "options": {
        // Optional options…
      }
    }
  ]
}
```

This maps `.module.scss` and `.module.sass` files. To map other files, see
[File extensions](#file-extensions).

Now run `tsc` with the `--runExternalCode` flag.

```sh
tsc --runExternalCode
```

If your code uses undefined CSS module classes, this will show an error.

### File extensions

By default, this maps `.module.scss` and `.module.sass` files. To map other files, set `extensions`
in the `contentMappers` entry. This replaces the default, rather than adding to it.

For example, if all your Sass files are CSS modules, map every `.scss` and `.sass` file:

```jsonc
{
  "contentMappers": [
    {
      "package": "sass-content-mapper",
      "extensions": [".scss", ".sass"]
    }
  ]
}
```

Extensions match the end of the file name, so `.scss` and `.sass` also cover `.module.scss` and
`.module.sass` files.

TypeScript 7.1 pre-releases before the RC, including 7.1 beta, don’t read the default, so they
always need `extensions`.

## Exports

The exported names follow those of
[`postcss-modules`](https://github.com/madyankin/postcss-modules). All exports are typed as
`string`.

- Classes and IDs, except those marked as `:global`.
- `@keyframes` names, except those marked as `:global`.
- The keys of a top-level `:export` block.
- Names defined or imported using `@value`.

An `:export` block can be used to share Sass variables with TypeScript.

## Editor support

In addition to type checking, this content mapper also provides useful editor integrations. Each
file is compiled with Sass, and the source map is used to map classes back to your Sass code.

- _“Go to Definition”_ in a TypeScript file will take you to the matching Sass class, ID, keyframes,
  `:export` key, or `@value`. For a generated class, such as `.block--modifier` from `&--modifier`,
  it takes you to the selector that generated it.
- Hovering an imported name in TypeScript will show the Sass definitions. For an `:export` key or a
  `@value`, it shows the compiled value.
- Like TypeScript values, Sass exports can be documented with JSDoc comments (`/**  */`). In an
  `:export` block, each key is documented separately.

Classes from other files, for example from a mixin in a partial, are typed, but _“Go to Definition”_
doesn’t work for them.

In your editor, changes to a file you `@use` or `@import`, such as a partial, don’t update the types
of the files that import it straight away. They’re updated when the importing file changes, or when
you restart the TypeScript server. This doesn’t affect `tsc`, which always compiles every file from
scratch.

If a file can’t be compiled, for example while you are typing, the types from the last successful
compile are kept.

In Visual Studio Code, install the
[TypeScript 7](https://marketplace.visualstudio.com/items?itemName=TypeScriptTeam.native-preview)
extension and run _“TypeScript: Enable TypeScript 7”_ from the Command Palette. You need to trust
the workspace and allow content mappers to run.

## Options

- `localsConvention` (`'camelCase' | 'camelCaseOnly' | 'dashes' | 'dashesOnly' | 'all' | 'none'`):
  Style of exported classnames, the keys in your json. For more information, see
  [`postcss-modules`](https://github.com/madyankin/postcss-modules#localsconvention).
- `loadPaths` (`string[]`): Additional
  [load paths](https://sass-lang.com/documentation/js-api/interfaces/options/#loadPaths), relative
  to your `tsconfig.json`. The `node_modules` folder next to your `tsconfig.json` is always a load
  path, and [`pkg:` URLs](https://sass-lang.com/documentation/at-rules/use/#pkg-urls) are supported.

## Sass syntax

This project uses Sass itself, so it supports everything your version of Sass supports, including
the indented syntax. Like your build, Sass doesn’t output rules without declarations, so their
classes aren’t exported.

`@import` works, but it’s
[deprecated in Sass](https://sass-lang.com/documentation/breaking-changes/import/). Use `@use`
instead.

## Compatibility

This project works with TypeScript 7.1 or greater and `sass-embedded` or `sass` 1.71.1 or greater,
and requires Node.js 22 or greater.

## Security

Normally, `tsc` is a self-contained binary that doesn’t execute third party code. By using content
mappers, you are deliberately breaking this trust boundary.

## License

[MIT](LICENSE.md) © [Remco Haszing](https://github.com/remcohaszing),
[Brody McKee](https://github.com/mrmckeb)
