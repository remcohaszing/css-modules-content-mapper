# css-modules-content-mapper

[![github actions](https://github.com/remcohaszing/css-modules-content-mapper/actions/workflows/ci.yaml/badge.svg)](https://github.com/remcohaszing/css-modules-content-mapper/actions/workflows/ci.yaml)
[![npm version](https://img.shields.io/npm/v/css-modules-content-mapper)](https://www.npmjs.com/package/css-modules-content-mapper)
[![npm downloads](https://img.shields.io/npm/dm/css-modules-content-mapper)](https://www.npmjs.com/package/css-modules-content-mapper)

A [TypeScript](https://www.typescriptlang.org) content mapper for
[CSS modules](https://github.com/css-modules/css-modules).

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [Exports](#exports)
- [Editor support](#editor-support)
- [Options](#options)
- [CSS syntax](#css-syntax)
- [Compatibility](#compatibility)
- [Security](#security)
- [License](#license)

## Installation

```sh
npm install css-modules-content-mapper
```

## Usage

In your `tsconfig.json`, add `css-modules-content-mapper` to the `contentMappers` array.

```jsonc
{
  "compilerOptions": {
    // …
  },
  "contentMappers": [
    {
      "package": "css-modules-content-mapper",
      "options": {
        // Optional options…
      }
    }
  ]
}
```

This maps `.module.css` files. To map other files, list them in `extensions`. TypeScript versions
before 7.1 RC always need `extensions`.

Now run `tsc` with the `--runExternalCode` flag.

```sh
tsc --runExternalCode
```

If your code uses undefined CSS module classes, this will show an error.

## Exports

The exported names follow those of
[`postcss-modules`](https://github.com/madyankin/postcss-modules). All exports are typed as
`string`.

- Classes and IDs, except those marked as `:global`.
- `@keyframes` names, except those marked as `:global`.
- The keys of a top-level `:export` block.
- Names defined or imported using `@value`.

## Editor support

In addition to type checking, this content mapper also provides useful editor integrations. This
project uses [`postcss-safe-parser`](https://github.com/postcss/postcss-safe-parser), a
fault-tolerant CSS parser. That means it will work even if your CSS has syntax errors, for example
while you are typing.

- _“Go to Definition”_ in a TypeScript file will take you to the matching CSS class, ID, keyframes,
  `:export` key, or `@value`.
- Hovering an imported name in TypeScript will show the CSS definitions.
- Like TypeScript values, CSS exports can be documented with JSDoc comments (`/**  */`). In an
  `:export` block, each key is documented separately.

## Options

- `localsConvention` (`'camelCase' | 'camelCaseOnly' | 'dashes' | 'dashesOnly' | 'all' | 'none'`):
  Style of exported classnames, the keys in your json. For more information, see
  [`postcss-modules`](https://github.com/madyankin/postcss-modules#localsconvention).

## CSS syntax

This project does **not** check CSS validity. You can use a linter, such as
[Stylelint](https://stylelint.io), for that. This project also doesn’t support CSS variants. For
[Sass](https://sass-lang.com), use
[`sass-content-mapper`](https://github.com/remcohaszing/css-modules-content-mapper/tree/main/packages/sass-content-mapper).
For [Less](https://lesscss.org), use
[`less-content-mapper`](https://github.com/remcohaszing/css-modules-content-mapper/tree/main/packages/less-content-mapper).

## Compatibility

This projects works with TypeScript 7.1 or greater and requires Node.js 22 or greater.

## Security

Normally, `tsc` is a self-contained binary that doesn’t execute third party code. By using content
mappers, you are deliberately breaking this trust boundary.

## License

[MIT](LICENSE.md) © [Remco Haszing](https://github.com/remcohaszing),
[Brody McKee](https://github.com/mrmckeb)
