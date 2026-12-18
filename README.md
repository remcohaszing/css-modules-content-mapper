# CSS modules content mappers

[![github actions](https://github.com/remcohaszing/css-modules-content-mapper/actions/workflows/ci.yaml/badge.svg)](https://github.com/remcohaszing/css-modules-content-mapper/actions/workflows/ci.yaml)
[![npm downloads](https://img.shields.io/npm/dm/css-modules-content-mapper)](https://www.npmjs.com/package/css-modules-content-mapper)

The monorepo for [TypeScript](https://www.typescriptlang.org) content mappers related to
[CSS modules](https://github.com/css-modules/css-modules).

![A screenshot of Visual Studio Code. TypeScript file imports names from a CSS file. There are an autocompletion window and hover information about a CSS class inside of the TypeScript file.](assets/screenshot.png)

## Table of Contents

- [Packages](#packages)
- [Visual Studio Code extension](#visual-studio-code-extension)
- [License](#license)

## Packages

| Package                                                                       | Description                                    |
| ----------------------------------------------------------------------------- | ---------------------------------------------- |
| [`css-modules-content-mapper`](packages/css-modules-content-mapper/README.md) | TypeScript content mapper for CSS modules      |
| [`less-content-mapper`](packages/less-content-mapper/README.md)               | TypeScript content mapper for Less CSS modules |
| [`sass-content-mapper`](packages/sass-content-mapper/README.md)               | TypeScript content mapper for Sass CSS modules |

## Visual Studio Code extension

The [CSS Modules Content Mapper](packages/vscode-css-modules-content-mapper/README.md) extension for
Visual Studio Code is available on the
[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=remcohaszing.vscode-css-modules-content-mapper).
It’s optional: the content mappers work without it. It adds editor support for projects that haven’t
configured a content mapper, and activates TypeScript when you open a CSS, Less, or Sass file.

## License

[MIT](LICENSE.md) © [Remco Haszing](https://github.com/remcohaszing),
[Brody McKee](https://github.com/mrmckeb)
