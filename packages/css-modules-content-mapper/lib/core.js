/**
 * @import { AtRule, Container, Declaration, Rule } from 'postcss'
 * @import { ClassName, Identifier } from 'postcss-selector-parser'
 * @import { Node as ValueNode } from 'postcss-value-parser'
 * @import {
 *   CloseProjectParams,
 *   InitializeResult,
 *   MapperDiagnostic,
 *   OpenProjectParams,
 *   OpenProjectResult,
 *   OptionDiagnostic,
 *   SpanMapFeature,
 *   SpanMapKind,
 *   SpanMapping,
 *   TransformParams,
 *   TransformResult
 * } from './protocol.js'
 */

import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

import { name as isIdentifierName } from 'estree-util-is-identifier-name'
import camelCase from 'lodash.camelcase'
import safe from 'postcss-safe-parser'
import parser from 'postcss-selector-parser'
import valueParser from 'postcss-value-parser'
import createReservedIdentifiers from 'reserved-identifiers'
import {
  createMessageConnection,
  StreamMessageReader,
  StreamMessageWriter
} from 'vscode-jsonrpc/node'

export { createBraceSyntax, isInLineComment } from './syntax.js'

const reservedIdentifiers = createReservedIdentifiers()
reservedIdentifiers.add('styles')

const allowedLocalsConventions = /** @type {const} */ ([
  'camelCase',
  'camelCaseOnly',
  'dashes',
  'dashesOnly',
  'all',
  'none'
])

/**
 * @template T
 *   The type of the eventual value.
 * @typedef {T | PromiseLike<T>} Promisable
 *   A value or a primise that resolves to that value.
 */

/**
 * @typedef {typeof allowedLocalsConventions[number]} LocalsConvention
 */

/**
 * @typedef CssContentMapperOptions
 *   Shared options for all CSS modules content mappers.
 * @property {LocalsConvention} [localsConvention]
 *   How to expose class names.
 */

/**
 * @template {{}} Options
 *   Content mapper options after validation.
 * @typedef PreprocessParams
 * @property {string} configFileName
 *   The absolute tsconfig path, or an empty string for a project without a config file.
 * @property {string} content
 *   The original content of the file to transform.
 * @property {string} fileName
 *   The absolute path of the file to transform.
 * @property {Options} options
 *   The adapter options returned by `validateOptions`.
 */

/**
 * @typedef Syntax
 *   The lexical rules of the original language. These are used to find classes and rules in the
 *   original content, starting from the positions the source map provides.
 * @property {(content: string, offset: number) => number} findSelectorEnd
 *   Find the offset where the selector starting at the given offset ends.
 * @property {(content: string, offset: number) => number} findRuleEnd
 *   Find the offset where the rule starting at the given offset ends.
 * @property {(content: string, offset: number) => boolean} isSelector
 *   Check whether the given offset is part of a selector, as opposed to a comment or a statement.
 * @property {(content: string, offset: number) => number} [findTokenStart]
 *   Find the offset where the selector token at the given offset starts, if the preprocessor maps
 *   a token to a position inside it. If omitted, the given offset is the start.
 * @property {(content: string, offset: number) => number} findTokenEnd
 *   Find the offset where the selector token starting at the given offset ends. This is used for
 *   tokens that generate a class, such as `&-suffix` or `#{interpolation}`.
 */

/**
 * @typedef CompiledResult
 * @property {string} css
 *   The compiled CSS.
 * @property {object} map
 *   A version 3 source map from the compiled CSS to the original content.
 * @property {Syntax} syntax
 *   The lexical rules of the original content.
 */

/**
 * @typedef FailedResult
 * @property {MapperDiagnostic[]} diagnostics
 *   Diagnostics explaining why the content could not be compiled.
 */

/**
 * @typedef {CompiledResult | FailedResult} PreprocessResult
 */

/**
 * @template {{}} Options
 *   Content mapper options after validation.
 * @typedef ValidateResult
 * @property {OptionDiagnostic[]} diagnostics
 *   Diagnostics for invalid option values.
 * @property {Options} options
 *   The options to use, with invalid values removed.
 */

/**
 * @template {{}} Options
 *   Content mapper options after validation.
 * @typedef Adapter
 *   An adapter for a CSS modules preprocessor.
 * @property {string} diagnosticSource
 *   The source identifier displayed for content mapper produced diagnostics.
 * @property {(params: PreprocessParams<Options>) => Promisable<PreprocessResult>} [preprocess]
 *   Compile the original content to CSS. If omitted, the content is treated as CSS.
 * @property {(options: Record<string, unknown>) =>
 *   Promisable<ValidateResult<Options>>} [validateOptions]
 *   Validate adapter-specific options from the `contentMappers` entry. TypeScript still opens the
 *   project if options are invalid, so the returned options are used instead of the original ones.
 * @property {() => void} [dispose]
 *   Release resources that would keep the process alive, such as a compiler process. This is
 *   called when the connection closes, so the mapper still exits cleanly if TypeScript stops
 *   without shutting it down, for example if it crashes.
 */

/**
 * @template {{}} Options
 *   Content mapper options after validation.
 * @typedef Project
 * @property {string} configFileName
 *   The absolute tsconfig path, or an empty string for a project without a config file.
 * @property {LocalsConvention | undefined} localsConvention
 *   The locals convention to apply.
 * @property {Options} options
 *   The options from the `contentMappers` entry.
 * @property {Map<string, string>} lastResults
 *   The last successfully transformed text per file name, used when compilation fails.
 */

/**
 * @typedef Location
 * @property {number} offset
 *   The offset in the original content.
 * @property {number} length
 *   The length of the span in the original content.
 */

/**
 * @typedef Snippet
 * @property {number} start
 *   The start offset of the snippet in the original content.
 * @property {number} end
 *   The end offset of the snippet in the original content.
 * @property {string} text
 *   The snippet text.
 */

/**
 * @typedef Source
 * @property {string} content
 *   The text that the CSS AST is parsed from.
 * @property {object} [map]
 *   A source map from the content to the original content, if the content was compiled.
 * @property {(node: Rule, selector: ClassName | Identifier) => Location | undefined} locate
 *   Find the location of a class or id selector in the original content.
 * @property {(node: AtRule | Declaration, index: number, name: string) =>
 *   Location | undefined} locateName
 *   Find the location of a name in the property of a declaration or in the params of an at-rule
 *   in the original content. The index is where the name starts in the property or the params.
 * @property {(node: AtRule | Rule) => Snippet | undefined} preview
 *   Get the original source text of a rule or an at-rule that has a block.
 */

/**
 * Format a source snippet as a code block in a JSDoc comment.
 *
 * @param {string} ext
 *   The code block language.
 * @param {string} snippet
 *   The source snippet.
 * @returns {string}
 *   The snippet formatted for a JSDoc comment.
 */
function formatPreview(ext, snippet) {
  return ` * \`\`\`${ext}\n * ${snippet
    .replaceAll(/\s*\/\*(.+?)\*\//g, '')
    .replaceAll('*/', '*\u200B/')
    .replaceAll('\n', '\n * ')}\n * \`\`\`\n`
}

/**
 * Create a source for plain CSS, where the AST positions are the original positions.
 *
 * @param {string} content
 *   The CSS content.
 * @returns {Source}
 *   The source.
 */
function createCssSource(content) {
  return {
    content,
    locate(node, selector) {
      return {
        offset: node.rangeBy().start.offset + selector.sourceIndex + 1,
        length: selector.value.length
      }
    },
    locateName(node, index, name) {
      const start =
        node.type === 'atrule' ? 1 + node.name.length + (node.raws.afterName?.length ?? 0) : 0
      return { offset: node.rangeBy().start.offset + start + index, length: name.length }
    },
    preview(node) {
      const { end, start } = node.rangeBy()
      const snippetStart = start.offset + 1 - start.column
      return {
        start: snippetStart,
        end: end.offset,
        text: content.slice(snippetStart, end.offset)
      }
    }
  }
}

/**
 * Check whether a character can be part of a CSS identifier.
 *
 * @param {string | undefined} char
 *   The character to check.
 * @returns {boolean}
 *   Whether the character can be part of a CSS identifier.
 */
function isIdentifierChar(char) {
  return char != null && (/[\w-]/.test(char) || char.charCodeAt(0) >= 0x80)
}

/**
 * Find a selector token, such as `.foo`, in a range of text.
 *
 * @param {string} content
 *   The text to search.
 * @param {string} token
 *   The token to find.
 * @param {number} from
 *   The offset to start searching from.
 * @param {number} to
 *   The offset to stop searching at.
 * @returns {number}
 *   The offset of the token, or -1 if it wasn’t found.
 */
function findToken(content, token, from, to) {
  // Search only the range, so a missing token doesn’t scan the rest of the content.
  const range = content.slice(from, to)
  let index = range.indexOf(token)
  while (index !== -1) {
    if (!isIdentifierChar(content[from + index + token.length])) {
      return from + index
    }
    index = range.indexOf(token, index + 1)
  }
  return -1
}

/**
 * Create a source for compiled CSS, where the AST positions are mapped back to the original
 * content using a source map.
 *
 * Preprocessors such as Sass emit one mapping per compiled rule, pointing at the start of the
 * innermost original selector. A class is located by searching for it in that selector first. If
 * it isn’t there, it may come from a parent selector, so the whole file is searched. If that fails
 * too, the class was generated, for example using `&-suffix` or `#{interpolation}`, and the token
 * at the mapped position is used.
 *
 * @param {string} content
 *   The original content.
 * @param {string} fileName
 *   The file name of the original content.
 * @param {CompiledResult} compiled
 *   The compiled CSS and how to map it back to the original content.
 * @returns {Source}
 *   The source.
 */
function createMappedSource(content, fileName, compiled) {
  const { css, map, syntax } = compiled
  const url = pathToFileURL(fileName).href

  /** @type {number[]} */
  const lineStarts = [0]
  for (let index = content.indexOf('\n'); index !== -1; index = content.indexOf('\n', index + 1)) {
    lineStarts.push(index + 1)
  }

  /**
   * The original offset of each compiled node. A rule is looked up once for its preview and once
   * for each class in it, so the result is cached.
   *
   * @type {Map<AtRule | Declaration | Rule, number | undefined>}
   */
  const origins = new Map()

  /**
   * Get the original offset of a compiled node.
   *
   * @param {AtRule | Declaration | Rule} node
   *   The compiled rule, at-rule, or declaration.
   * @returns {number | undefined}
   *   The offset in the original content, or undefined if the node comes from another file.
   */
  function getOrigin(node) {
    if (origins.has(node)) {
      return origins.get(node)
    }

    const start = node.source?.start
    const position = start && node.source?.input.origin(start.line, start.column)
    // PostCSS positions are 1-based.
    const origin =
      position && position.url === url
        ? (lineStarts[position.line - 1] ?? 0) + position.column - 1
        : undefined
    origins.set(node, origin)
    return origin
  }

  /**
   * The offsets of every class and ID token in the original content, built on first use. Searching
   * the whole content for each class instead is quadratic for large files.
   *
   * @type {Map<string, number[]> | undefined}
   */
  let tokenOffsets

  /**
   * Find the first occurrence of a class or ID token in the original content that is part of a
   * selector.
   *
   * @param {string} token
   *   The token to find, such as `.foo`.
   * @returns {number}
   *   The offset of the token, or -1 if it wasn’t found.
   */
  function findSelectorToken(token) {
    if (!tokenOffsets) {
      tokenOffsets = new Map()
      for (const match of content.matchAll(/[#.][\w\u0080-￿-]+/g)) {
        const offsets = tokenOffsets.get(match[0])
        if (offsets) {
          offsets.push(match.index)
        } else {
          tokenOffsets.set(match[0], [match.index])
        }
      }
    }

    return tokenOffsets.get(token)?.find((index) => syntax.isSelector(content, index)) ?? -1
  }

  return {
    content: css,
    map,
    locate(node, selector) {
      const origin = getOrigin(node)
      const token = (selector.type === 'id' ? '#' : '.') + selector.value

      if (origin != null) {
        const inSelector = findToken(
          content,
          token,
          origin,
          syntax.findSelectorEnd(content, origin)
        )
        if (inSelector !== -1) {
          return { offset: inSelector + 1, length: selector.value.length }
        }
      }

      const anywhere = findSelectorToken(token)
      if (anywhere !== -1) {
        return { offset: anywhere + 1, length: selector.value.length }
      }

      if (origin == null) {
        return
      }

      let start = syntax.findTokenStart?.(content, origin) ?? origin
      if ((content[start] === '.' || content[start] === '#') && content[start + 1] !== '{') {
        start += 1
      }
      const end = syntax.findTokenEnd(content, start)
      if (end > start) {
        return { offset: start, length: end - start }
      }
    },
    locateName(node, index, name) {
      const origin = getOrigin(node)
      if (origin == null) {
        return
      }

      // The source map points at the start of the node. The params of an at-rule follow its name.
      let start = node.type === 'atrule' ? origin + 1 + node.name.length : origin
      while (/\s/.test(content[start] ?? '')) {
        start += 1
      }

      /**
       * Check whether the name is at an offset in the original content.
       *
       * @param {number} offset
       *   The offset to check.
       * @returns {boolean}
       *   Whether the name is at the offset.
       */
      function isNameAt(offset) {
        return (
          content.startsWith(name, offset) &&
          !isIdentifierChar(content[offset - 1]) &&
          !isIdentifierChar(content[offset + name.length])
        )
      }

      // If the text before the name compiles to itself, the name is at the same position.
      if (isNameAt(start + index)) {
        return { offset: start + index, length: name.length }
      }

      // If the name is the first token, but it isn’t in the original content, it was generated, for
      // example using `#{interpolation}`. Searching for it could match the value instead.
      if (index === 0) {
        const tokenEnd = syntax.findTokenEnd(content, start)
        return tokenEnd > start ? { offset: start, length: tokenEnd - start } : undefined
      }

      // Otherwise the name may have moved, for example because whitespace was normalized.
      const end = syntax.findSelectorEnd(content, origin)
      for (let offset = start; offset < end; offset += 1) {
        if (isNameAt(offset)) {
          return { offset, length: name.length }
        }
      }
    },
    preview(node) {
      const origin = getOrigin(node)
      if (origin == null) {
        return
      }

      const start = content.lastIndexOf('\n', origin - 1) + 1
      const end = syntax.findRuleEnd(content, origin)
      return { start, end, text: content.slice(start, end) }
    }
  }
}

/**
 * Check whether a node is an ICSS `:export` rule. These are only supported at the top level.
 *
 * @param {Container | undefined} node
 *   The node to check.
 * @returns {boolean}
 *   Whether the node is an ICSS `:export` rule.
 * @see https://github.com/css-modules/icss#export
 */
function isExportRule(node) {
  return (
    node?.type === 'rule' &&
    /** @type {Rule} */ (node).selector === ':export' &&
    node.parent?.type === 'root'
  )
}

/**
 * @typedef ExportedName
 * @property {string} name
 *   The exported name.
 * @property {number} index
 *   Where the name starts in the params of the at-rule.
 */

/**
 * Get the name that a keyframes at-rule exports.
 *
 * A name written as a string isn’t exported, because `postcss-modules` keeps the quotes in the
 * exported name.
 *
 * @param {string} params
 *   The params of the at-rule.
 * @returns {ExportedName | undefined}
 *   The exported name, or undefined if the params aren’t a single local name, for example because
 *   the keyframes are global or the name is a string.
 * @see https://github.com/css-modules/postcss-modules-local-by-default/blob/v4.2.0/src/index.js#L575-L600
 */
function getKeyframesName(params) {
  try {
    const { nodes } = parser().astSync(params)
    let node = nodes.length === 1 && nodes[0]?.nodes.length === 1 ? nodes[0].first : undefined
    if (
      node?.type === 'pseudo' &&
      node.value === ':local' &&
      node.nodes.length === 1 &&
      node.first.nodes.length === 1
    ) {
      node = node.first.first
    }

    if (node?.type === 'tag') {
      return { name: node.value, index: node.sourceIndex }
    }
  } catch {
    // Fail silently. The name is not exposed.
  }
}

/**
 * @typedef ScopeSelector
 * @property {string} selector
 *   The selector list between the parentheses.
 * @property {number} index
 *   Where the selector list starts in the params of the at-rule.
 */

/**
 * Get the selector lists in the prelude of a `@scope` at-rule: the scope root and the scope limit.
 *
 * The params are tokenized instead of split on `to`, because `to` may be part of a selector, such
 * as `.tooltip`.
 *
 * @param {string} params
 *   The params of the at-rule, such as `(.root) to (.limit)`.
 * @returns {ScopeSelector[]}
 *   The selector lists, or an empty array if the prelude is empty or invalid.
 * @see https://drafts.csswg.org/css-cascade-6/#scope-syntax
 */
function getScopeSelectors(params) {
  const nodes = valueParser(params).nodes.filter(
    (node) => node.type !== 'space' && node.type !== 'comment'
  )

  /**
   * Get the selector list of a node if it’s parenthesized.
   *
   * @param {ValueNode | undefined} node
   *   The node to check.
   * @returns {ScopeSelector | undefined}
   *   The selector list without its parentheses, or undefined if the node isn’t parenthesized.
   */
  function toScopeSelector(node) {
    if (node?.type === 'function' && !node.value && !node.unclosed) {
      return {
        selector: params.slice(node.sourceIndex + 1, node.sourceEndIndex - 1),
        index: node.sourceIndex + 1
      }
    }
  }

  /** @type {ScopeSelector[]} */
  const selectors = []
  let index = 0

  // The scope root is optional.
  const root = toScopeSelector(nodes[index])
  if (root) {
    selectors.push(root)
    index += 1
  }

  // The scope limit is optional too.
  const to = nodes[index]
  if (to?.type === 'word' && to.value.toLowerCase() === 'to') {
    const limit = toScopeSelector(nodes[index + 1])
    if (!limit) {
      return []
    }
    selectors.push(limit)
    index += 2
  }

  return index === nodes.length ? selectors : []
}

/**
 * Get the class and id selectors that are local in a selector list.
 *
 * @param {string} selector
 *   The selector list.
 * @returns {(ClassName | Identifier)[]}
 *   The local class and id selectors. Their source index is relative to the selector list.
 * @throws {Error}
 *   If the selector list can’t be parsed.
 */
function getLocalSelectors(selector) {
  /** @type {(ClassName | Identifier)[]} */
  const locals = []
  let isGlobal = false

  parser()
    .astSync(selector)
    .walk((node) => {
      if (node.type === 'pseudo') {
        if (node.value === ':global') {
          if (node.nodes.length === 0) {
            isGlobal = true
          } else {
            node.removeAll()
          }
        }

        if (node.value === ':local' && node.nodes.length === 0) {
          isGlobal = false
        }

        return
      }

      if (!isGlobal && (node.type === 'class' || node.type === 'id')) {
        locals.push(node)
      }
    })

  return locals
}

/**
 * @typedef ExportedValue
 * @property {string} name
 *   The exported name.
 * @property {number} index
 *   Where the name starts in the params of the at-rule.
 * @property {string} params
 *   The params of an at-rule that only exports this name, used to preview it.
 */

/**
 * Get the names that a list of `@value` import aliases exports.
 *
 * @param {ValueNode[]} nodes
 *   The nodes of the aliases, such as `a, b as c`.
 * @param {string} path
 *   The path the aliases are imported from, as written in the CSS.
 * @returns {ExportedValue[]}
 *   The exported names.
 */
function getValueImportNames(nodes, path) {
  /** @type {ExportedValue[]} */
  const names = []
  let start = 0

  for (let index = 0; index <= nodes.length; index += 1) {
    const node = nodes[index]
    if (node && (node.type !== 'div' || node.value !== ',')) {
      continue
    }

    // An alias is either `name` or `name as alias`. The alias is what’s exported.
    const nodesOfAlias = nodes.slice(start, index)
    const [name, , as, , alias] = nodesOfAlias
    const exported = as?.type === 'word' && as.value === 'as' ? alias : name
    if (exported?.type === 'word' && /^[\w-]+$/.test(exported.value)) {
      names.push({
        name: exported.value,
        index: exported.sourceIndex,
        params: `${valueParser.stringify(nodesOfAlias).trim()} from ${path}`
      })
    }
    start = index + 1
  }

  return names
}

/**
 * Get the names that a CSS modules `@value` at-rule exports.
 *
 * @param {string} params
 *   The params of the at-rule.
 * @returns {ExportedValue[]}
 *   The exported names.
 * @see https://github.com/css-modules/postcss-modules-values/blob/v4.0.0/src/index.js#L5-L7
 */
function getValueNames(params) {
  const { nodes } = valueParser(params)
  const [first, ...rest] = nodes

  // An import ends with `from` and a path, such as `a, b as c from "./values.css"`.
  const [beforeFrom, from, afterFrom, path] = nodes.slice(-4)
  if (
    nodes.length > 4 &&
    beforeFrom?.type === 'space' &&
    from?.type === 'word' &&
    from.value === 'from' &&
    afterFrom?.type === 'space' &&
    (path?.type === 'string' || path?.type === 'word')
  ) {
    const aliases = nodes.slice(0, -4)
    // The aliases may be wrapped in parentheses.
    return getValueImportNames(
      aliases.length === 1 && first?.type === 'function' && !first.value ? first.nodes : aliases,
      valueParser.stringify(path)
    )
  }

  // A definition is a name and a value, such as `name: value`. The colon is optional.
  if (
    first?.type === 'word' &&
    /^[\w-]+$/.test(first.value) &&
    (rest[0]?.type === 'div' || rest[0]?.type === 'space') &&
    rest.slice(1).some((node) => node.type !== 'space' && node.type !== 'comment')
  ) {
    return [{ name: first.value, index: first.sourceIndex, params }]
  }

  return []
}

/**
 * Convert a string from dashes to camel case.
 *
 * @param {string} string
 *   The input string.
 * @returns {string}
 *   The camel case string
 * @see https://github.com/madyankin/postcss-modules/blob/v9.0.1/src/localsConvention.js#L3-L5
 */
function dashesCamelCase(string) {
  return string.replaceAll(/-+(\w)/g, (_, firstLetter) => firstLetter.toUpperCase())
}

/**
 * Collect local names for a given class name.
 *
 * @param {LocalsConvention | undefined} localsConvention
 *   The locals convention to apply.
 * @param {string} className
 *   The CSS class name for which to collect local names.
 * @param {Set<string>} localNames
 *   The local names to add to.
 * @see https://github.com/madyankin/postcss-modules/blob/v9.0.1/src/localsConvention.js#L25-L53
 */
function collectLocalNames(localsConvention, className, localNames) {
  switch (localsConvention) {
    case 'all':
      localNames.add(className)
      localNames.add(camelCase(className))
      localNames.add(dashesCamelCase(className))
      break

    case 'camelCase':
      localNames.add(className)
      localNames.add(camelCase(className))
      break

    case 'camelCaseOnly':
      localNames.add(camelCase(className))
      break

    case 'dashes':
      localNames.add(className)
      localNames.add(dashesCamelCase(className))
      break

    case 'dashesOnly':
      localNames.add(dashesCamelCase(className))
      break

    default:
      localNames.add(className)
      break
  }
}

/**
 * Create a diagnostic for an unexpected error.
 *
 * @param {string} prefix
 *   What couldn’t be done.
 * @param {unknown} error
 *   The error that was thrown.
 * @param {number} code
 *   The diagnostic code.
 * @returns {MapperDiagnostic}
 *   The diagnostic.
 */
function createErrorDiagnostic(prefix, error, code) {
  const reason = error instanceof Error ? error.message : String(error)
  return {
    messageText: `${prefix}: ${reason.replace(/\.$/, '')}.`,
    start: 0,
    length: 0,
    code
  }
}

/**
 * Start a content mapper for CSS modules, optionally compiled from another language.
 *
 * @template {{}} Options
 *   Content mapper options after validation.
 * @param {Adapter<Options>} adapter
 *   The adapter that defines how the content is processed.
 * @returns {undefined}
 *   Nothing.
 */
export function startMapper(adapter) {
  /**
   * Map a project handle to its settings.
   *
   * @type {Map<string, Project<Options>>}
   */
  const projects = new Map()

  /**
   * Close a project
   *
   * @param {CloseProjectParams} params
   *   The params sent by TypeScript.
   */
  function closeProject({ projectHandle }) {
    projects.delete(projectHandle)
  }

  /**
   * Initialize the TypeScript content mapper.
   *
   * @returns {InitializeResult}
   *   The result for the `initialize` request.
   */
  function initialize() {
    return {
      positionEncoding: 'utf-16',
      diagnosticSource: adapter.diagnosticSource
    }
  }

  /**
   * Open a project
   *
   * @param {OpenProjectParams} params
   *   The params sent by TypeScript.
   * @returns {Promise<OpenProjectResult>}
   *   The result that TypeScript expects.
   */
  async function openProject({ configFileName, options = {}, projectHandle }) {
    const { localsConvention } = /** @type {CssContentMapperOptions} */ (options)

    /** @type {OptionDiagnostic[]} */
    const optionDiagnostics = []

    const isValidLocalsConvention =
      localsConvention == null || allowedLocalsConventions.includes(localsConvention)
    if (!isValidLocalsConvention) {
      optionDiagnostics.push({
        path: ['localsConvention'],
        messageText: `Argument for 'localsConvention' option must be: ${allowedLocalsConventions.map((value) => `'${value}'`).join(', ')}.`,
        code: 1001
      })
    }

    const validated = await adapter.validateOptions?.(options)
    if (validated) {
      optionDiagnostics.push(...validated.diagnostics)
    }

    // TypeScript still opens the project if options are invalid. Storing nothing would discard all
    // settings, and storing the original options would pass invalid values to the preprocessor, so
    // the project is stored with only the valid values.
    projects.set(projectHandle, {
      configFileName: configFileName ?? '',
      localsConvention: isValidLocalsConvention ? localsConvention : undefined,
      // Without `validateOptions`, the adapter takes no options.
      options: validated ? validated.options : /** @type {Options} */ ({}),
      lastResults: new Map()
    })

    return optionDiagnostics.length ? { optionDiagnostics } : {}
  }

  /**
   * Generate a CSS modules TypeScript export from a CSS source.
   *
   * @param {Source} source
   *   The source to generate the export from.
   * @param {string} ext
   *   The file extension, used as the language of previews.
   * @param {string} fileName
   *   The file name of the CSS.
   * @param {Project<Options>} project
   *   The project the CSS belongs to.
   * @returns {{ text: string, mappings: SpanMapping[] }}
   *   The generated text and its mappings to the original content.
   */
  function generate(source, ext, fileName, project) {
    let text = 'declare const styles: {'
    let comment = ''

    /** @type {Map<string, { doc: string, localNames: Set<string>, original: Location | undefined, snippets: Snippet[] }>} */
    const data = new Map()

    /** @type {SpanMapping[]} */
    const mappings = []

    const root = safe(
      source.content,
      source.map ? { from: fileName, map: { prev: source.map } } : { from: fileName }
    )

    /**
     * Add an export, or extend it if a previous rule already exported the same name.
     *
     * @param {string} name
     *   The exported name as written in the CSS.
     * @param {string} doc
     *   The documentation to show for this occurrence.
     * @param {Snippet | undefined} snippet
     *   The original source text that the documentation was made from, if known.
     * @param {() => Location | undefined} locate
     *   Find the location of the name in the original content. This is only called if the export
     *   doesn’t have a location yet.
     */
    function addExport(name, doc, snippet, locate) {
      let d = data.get(name)
      if (!d) {
        d = {
          doc: '',
          localNames: new Set(),
          original: undefined,
          snippets: []
        }
        data.set(name, d)
      }

      // Compiled nested rules repeat their parent selectors. If this rule is part of a rule that
      // already documents this name, its comment and preview would be duplicates.
      if (
        !snippet ||
        !d.snippets.some(({ end, start }) => start <= snippet.start && snippet.end <= end)
      ) {
        d.doc += doc
        if (snippet) {
          d.snippets.push(snippet)
        }
      }
      d.original ??= locate()
      collectLocalNames(project.localsConvention, name, d.localNames)
    }

    /**
     * Find the location of a name in the params of an at-rule.
     *
     * @param {AtRule} node
     *   The at-rule.
     * @param {number} index
     *   Where the name starts in the params.
     * @param {string} name
     *   The name to locate.
     * @returns {Location | undefined}
     *   The location in the original content.
     */
    function locateParam(node, index, name) {
      // PostCSS only keeps the raw params if they differ from the original text, for example
      // because they contain a comment. In that case the index doesn’t match the original text.
      if (node.raws.params) {
        return
      }

      return source.locateName(node, index, name)
    }

    root.walk((node) => {
      switch (node.type) {
        case 'atrule':
          if (/keyframes$/i.test(node.name)) {
            const keyframes = getKeyframesName(node.params)
            if (keyframes) {
              const snippet = source.preview(node)
              addExport(
                keyframes.name,
                comment + (snippet == null ? '' : formatPreview(ext, snippet.text)),
                snippet,
                () => locateParam(node, keyframes.index, keyframes.name)
              )
            }
            comment = ''
          } else if (node.name.toLowerCase() === 'value') {
            for (const { index, name, params } of getValueNames(node.params)) {
              addExport(
                name,
                // Each name only previews its own alias, so a long import isn’t repeated for
                // every name.
                comment + formatPreview(ext, `@${node.name} ${params};`),
                undefined,
                () => locateParam(node, index, name)
              )
            }
            comment = ''
          } else if (node.name.toLowerCase() === 'scope') {
            // Only the prelude is previewed. The block may be long, and its rules are previewed
            // on their own.
            const doc = comment + formatPreview(ext, `@${node.name} ${node.params}`)
            // The same name may be in the scope root and the scope limit.
            const exported = new Set()
            for (const { index, selector } of getScopeSelectors(node.params)) {
              let locals
              try {
                locals = getLocalSelectors(selector)
              } catch {
                // Fail silently. The properties are not exposed.
                continue
              }

              for (const local of locals) {
                if (exported.has(local.value)) {
                  continue
                }
                exported.add(local.value)
                addExport(local.value, doc, undefined, () =>
                  // Skip the `.` or `#` of the selector.
                  locateParam(node, index + local.sourceIndex + 1, local.value)
                )
              }
            }
            // If the prelude exports nothing, the comment documents the first rule in the block.
            if (exported.size > 0) {
              comment = ''
            }
          }
          break
        case 'comment':
          // Comments inside `:export` are handled together with its declarations.
          if (node.text.startsWith('*') && !isExportRule(node.parent)) {
            comment = ` ${node.text}\n`
          }
          break
        case 'rule': {
          if (isExportRule(node)) {
            comment = ''
            for (const child of node.nodes) {
              if (child.type === 'comment') {
                if (child.text.startsWith('*')) {
                  comment = ` ${child.text}\n`
                }
              } else if (child.type === 'decl') {
                addExport(
                  child.prop,
                  comment + formatPreview(ext, `:export {\n  ${child};\n}`),
                  undefined,
                  () => source.locateName(child, 0, child.prop)
                )
                comment = ''
              }
            }
            comment = ''
            break
          }

          const snippet = source.preview(node)
          const preview = snippet == null ? '' : formatPreview(ext, snippet.text)

          try {
            for (const selector of getLocalSelectors(node.selector)) {
              addExport(selector.value, comment + preview, snippet, () =>
                source.locate(node, selector)
              )
            }
          } catch {
            // Fail silently. The properties are not exposed.
          }
          comment = ''
        }
      }
    })

    for (const [, { doc, localNames, original }] of data) {
      for (const localName of localNames) {
        text += '\n/**\n'
        text += doc
        text += ' */\nreadonly '
        const quoted = isIdentifierName(localName) ? localName : JSON.stringify(localName)
        if (original != null) {
          mappings.push([
            text.length,
            quoted.length,
            original.offset,
            original.length,
            /** @satisfies {SpanMapKind.Alias} */ (2),
            /** @satisfies {SpanMapFeature.Definition} */ (8) |
              /** @satisfies {SpanMapFeature.References} */ (64)
          ])
        }
        text += quoted
        text += ': string\n'
      }
    }

    text += '}\n\nexport default styles\n'

    let identifierCounter = 0
    const exportedNames = new Set(['default'])
    for (const [value, { doc, localNames, original }] of data) {
      /** @type {string} */
      let identifier
      if (isIdentifierName(value) && !reservedIdentifiers.has(value)) {
        identifier = value
      } else {
        // Skip `$N` names if already declared in the stylesheet, such as `.\$0`.
        while (data.has(`$${identifierCounter}`)) {
          identifierCounter += 1
        }
        identifier = `$${identifierCounter}`
        identifierCounter += 1
      }
      text += '\n/**\n'
      text += doc
      text += ' */\ndeclare const '
      if (original != null) {
        mappings.push([
          text.length,
          identifier.length,
          original.offset,
          original.length,
          /** @satisfies {SpanMapKind.Alias} */ (2),
          /** @satisfies {SpanMapFeature.Definition} */ (8) |
            /** @satisfies {SpanMapFeature.References} */ (64)
        ])
      }
      text += identifier
      text += ': string\n\nexport { '
      for (const localName of localNames) {
        if (exportedNames.has(localName)) {
          continue
        }
        exportedNames.add(localName)
        text += identifier
        if (identifier !== localName) {
          const quoted = isIdentifierName(localName) ? localName : JSON.stringify(localName)
          text += ' as '
          text += quoted
        }
        text += ', '
      }
      text += '}\n\n'
    }

    return { text, mappings }
  }

  /**
   * Transform content into a CSS modules TypeScript export.
   *
   * @param {TransformParams} params
   *   The transform request parameters as given by TypeScript.
   * @returns {Promise<TransformResult>}
   *   The transform response expected by TypeScript.
   */
  async function transform({ content, fileName, projectHandle }) {
    const project = projects.get(projectHandle)
    assert.ok(project)

    const ext = fileName.slice(fileName.lastIndexOf('.') + 1)

    if (!adapter.preprocess) {
      return {
        extension: '.ts',
        ...generate(createCssSource(content), ext, fileName, project)
      }
    }

    /** @type {PreprocessResult} */
    let result
    try {
      result = await adapter.preprocess({
        configFileName: project.configFileName,
        content,
        fileName,
        options: project.options
      })
    } catch (error) {
      // An adapter should report compile errors as diagnostics, but anything it throws is treated
      // the same way, so a bug in a preprocessor doesn’t fail the TypeScript request.
      result = { diagnostics: [createErrorDiagnostic('Cannot compile this file', error, 2000)] }
    }

    if (!('diagnostics' in result)) {
      try {
        const { mappings, text } = generate(
          createMappedSource(content, fileName, result),
          ext,
          fileName,
          project
        )
        project.lastResults.set(fileName, text)
        return { extension: '.ts', text, mappings }
      } catch (error) {
        // The file compiled, but its types can’t be generated, for example because of an invalid
        // source map. This shouldn’t fail the TypeScript request either.
        result = {
          diagnostics: [createErrorDiagnostic('Cannot generate types for this file', error, 2001)]
        }
      }
    }

    // Keep the last known exports while the file can’t be compiled, for example while typing. The
    // mappings are dropped, because they point at offsets in outdated content.
    return {
      extension: '.ts',
      text:
        project.lastResults.get(fileName) ??
        generate(createCssSource(''), ext, fileName, project).text,
      mappings: [],
      diagnostics: result.diagnostics
    }
  }

  const connection = createMessageConnection(
    new StreamMessageReader(process.stdin),
    new StreamMessageWriter(process.stdout)
  )

  connection.onRequest('closeProject', closeProject)
  connection.onRequest('initialize', initialize)
  connection.onRequest('openProject', openProject)
  connection.onRequest('transform', transform)

  connection.onClose(() => {
    adapter.dispose?.()
  })

  connection.listen()
}
