# CSS Modules Content Mapper

[![github actions](https://github.com/remcohaszing/css-modules-content-mapper/actions/workflows/ci.yaml/badge.svg)](https://github.com/remcohaszing/css-modules-content-mapper/actions/workflows/ci.yaml)

A [Visual Studio Code](https://code.visualstudio.com) extension that provides
[TypeScript](https://www.typescriptlang.org) content mapper support for
[CSS modules](https://github.com/css-modules/css-modules).

![A screenshot of Visual Studio Code. TypeScript file imports names from a CSS file. There are an autocompletion window and hover information about a CSS class inside of the TypeScript file.](https://raw.githubusercontent.com/remcohaszing/css-modules-content-mapper/refs/heads/main/assets/screenshot.png)

## Table of Contents

- [Introduction](#introduction)
- [Installation](#installation)
- [Configuration](#configuration)
- [Compatibility](#compatibility)
- [Security](#security)
- [License](#license)

## Introduction

This extension provides [CSS module](https://github.com/css-modules/css-modules) support for
[TypeScript](https://www.typescriptlang.org/) 7.1 or greater. For example, it provides type
checking, hover information, and completions in JavaScript and TypeScript files. The supported file
formats are [CSS](https://developer.mozilla.org/docs/Web/CSS) (via
[`css-modules-content-mapper`](https://github.com/remcohaszing/css-modules-content-mapper/tree/main/packages/css-modules-content-mapper#readme)),
[Less](https://lesscss.org) (via
[`less-content-mapper`](https://github.com/remcohaszing/css-modules-content-mapper/tree/main/packages/less-content-mapper#readme))
and [Sass / SCSS](https://sass-lang.com) (via
[`sass-content-mapper`](https://github.com/remcohaszing/css-modules-content-mapper/tree/main/packages/sass-content-mapper#readme))
files in Visual Studio Code.

You don’t need this extension to use those content mappers. They work fine without it. However, this
extension augments them with the following additional functionality:

- Activate TypeScript when a CSS, Less, Sass, or SCSS file is opened.
- Provide CSS module editor support for projects that haven’t configured the content mapper.

## Installation

In Visual Studio Code, open Quick Open using <kbd>Ctrl</kbd> + <kbd>P</kbd> (<kbd>Command</kbd> +
<kbd>P</kbd> on macOS), and enter:

```sh
ext install remcohaszing.vscode-css-modules-content-mapper
```

This also installs the
[TypeScript 7](https://marketplace.visualstudio.com/items?itemName=TypeScriptTeam.native-preview)
extension. To enable it, run _“TypeScript: Enable TypeScript 7”_ from the Command Palette. You need
to trust the workspace and allow content mappers to run.

## Configuration

This extension has no configuration options.

For instructions on how to configure these content mappers in your project, look at
[`css-modules-content-mapper`](https://github.com/remcohaszing/css-modules-content-mapper/tree/main/packages/css-modules-content-mapper#readme),
[`less-content-mapper`](https://github.com/remcohaszing/css-modules-content-mapper/tree/main/packages/less-content-mapper#readme),
or
[`sass-content-mapper`](https://github.com/remcohaszing/css-modules-content-mapper/tree/main/packages/sass-content-mapper#readme)
respectively.

## Compatibility

This project requires Visual Studio Code 1.150.0 or greater and depends on the
[TypeScript 7](https://marketplace.visualstudio.com/items?itemName=TypeScriptTeam.native-preview)
extension.

## Security

By default this extension runs a bundled version of the content mappers. If content mappers are
configured in your project, TypeScript will load the content mappers from your `node_modules`.

## License

[MIT](LICENSE.md) © [Remco Haszing](https://github.com/remcohaszing),
[Brody McKee](https://github.com/mrmckeb)
