import type { OpenProjectResult } from 'content-mapper-test-utils'

import assert from 'node:assert/strict'
import { dirname } from 'node:path'
import { after, test } from 'node:test'
import { fileURLToPath } from 'node:url'

import { createContentMapper, transformResultToMarkdown } from 'content-mapper-test-utils'
import { testFixturesDirectory } from 'snapshot-fixtures'

import pkg from '../package.json' with { type: 'json' }

type ContentMapper = Awaited<ReturnType<typeof createContentMapper>>

/**
 * Get Node.js arguments that change which packages imports resolve to.
 *
 * @param redirects
 *   A mapping of package names to the package to resolve instead. Use `null` to make a package fail
 *   to resolve, as if it weren’t installed.
 * @returns
 *   The Node.js arguments.
 */
function redirectPackages(redirects: Record<string, null | string>): string[] {
  const entries = Object.entries(redirects)
  if (!entries.length) {
    return []
  }

  const hook = `
    import { registerHooks } from 'node:module'

    const redirects = new Map(${JSON.stringify(entries)})

    registerHooks({
      resolve(specifier, context, nextResolve) {
        const target = redirects.has(specifier) ? redirects.get(specifier) : specifier
        if (target === null) {
          throw Object.assign(new Error(\`Cannot find package '\${specifier}'\`), {
            code: 'ERR_MODULE_NOT_FOUND'
          })
        }
        return nextResolve(target, context)
      }
    })
  `

  return ['--import', `data:text/javascript,${encodeURIComponent(hook)}`]
}

/**
 * Start the Sass content mapper.
 *
 * @param redirects
 *   Packages to redirect or hide, to control which Sass implementation the mapper uses.
 * @returns
 *   The content mapper.
 */
function createSassContentMapper(redirects: Record<string, null | string>): Promise<ContentMapper> {
  const [command, ...args] = pkg.typescript.contentMapper.exec
  assert.ok(command)
  return createContentMapper(new URL('../package.json', import.meta.url), {
    exec: [command, ...redirectPackages(redirects), ...args]
  })
}

/**
 * Render option diagnostics as markdown, so invalid options can be tested with snapshots.
 *
 * @param openProjectResult
 *   The result of opening the project.
 * @returns
 *   The markdown, or an empty string if the options are valid.
 */
function optionDiagnosticsToMarkdown(openProjectResult: OpenProjectResult): string {
  if (!openProjectResult.optionDiagnostics?.length) {
    return ''
  }

  const items = openProjectResult.optionDiagnostics.map(({ messageText, path }) => {
    const location = path
      .map((segment) => (typeof segment === 'number' ? `[${segment}]` : `.${segment}`))
      .join('')
      .slice(1)
    return `- \`${location || 'options'}\`: \`${messageText}\``
  })

  return `\n## Option diagnostics\n\n${items.join('\n')}\n`
}

// All implementations must produce the same output.
const sassV1 = await createSassContentMapper({ 'sass-embedded': null, sass: 'sass-v1' })
const sassEmbedded = await createSassContentMapper({ sass: null })
const sass = await createSassContentMapper({ 'sass-embedded': null })

after(() => {
  sassV1.dispose()
  sassEmbedded.dispose()
  sass.dispose()
})

test('initialize', () => {
  for (const contentMapper of [sassEmbedded, sass, sassV1]) {
    assert.deepEqual(contentMapper.initializeResult, {
      positionEncoding: 'utf-16',
      diagnosticSource: 'Sass'
    })
  }
})

/**
 * Create a fixture test that transforms the input with a content mapper.
 *
 * @param contentMapper
 *   The content mapper to use.
 * @returns
 *   The fixture test.
 */
function createTransformTest(contentMapper: ContentMapper) {
  return async (file: { path: string }): Promise<string> => {
    const original = String(file)
    await using project = await contentMapper.openProject(dirname(file.path))

    const transform = await project.transform(file.path, original)

    return (
      transformResultToMarkdown(original, transform) +
      optionDiagnosticsToMarkdown(project.openProjectResult)
    )
  }
}

testFixturesDirectory({
  directory: new URL('../fixtures', import.meta.url),
  write: false,
  tests: {
    'sass-v1': { expected: 'transform.md', generate: createTransformTest(sassV1) },
    'sass-embedded': { expected: 'transform.md', generate: createTransformTest(sassEmbedded) },
    sass: { expected: 'transform.md', generate: createTransformTest(sass) }
  }
})

test('reports a diagnostic if neither sass-embedded nor sass is installed', async () => {
  const messageText = "Either 'sass-embedded' or 'sass' must be installed."
  const fixture = new URL('../fixtures/nesting/', import.meta.url)

  using contentMapper = await createSassContentMapper({ 'sass-embedded': null, sass: null })
  await using project = await contentMapper.openProject(fixture)

  assert.deepEqual(project.openProjectResult, {
    optionDiagnostics: [{ path: [], messageText, code: 3002 }]
  })

  const transform = await project.transform(
    fileURLToPath(new URL('input.scss', fixture)),
    '.a {\n  color: red;\n}\n'
  )
  assert.deepEqual(transform, {
    extension: '.ts',
    text: 'declare const styles: {}\n\nexport default styles\n',
    mappings: [],
    diagnostics: [{ messageText, start: 0, length: 0, code: 4002 }]
  })
})
