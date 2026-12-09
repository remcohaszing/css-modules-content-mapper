import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { readFile } from 'node:fs/promises'
import { after, before, describe, test } from 'node:test'
import { fileURLToPath } from 'node:url'

import {
  createMessageConnection,
  StreamMessageReader,
  StreamMessageWriter
} from 'vscode-jsonrpc/node'

interface Diagnostic {
  code?: number | string
}

interface Location {
  range: { start: { character: number; line: number } }
  uri: string
}

// The language server resolves content mapper packages from the workspace root, not from the
// tsconfig, so the workspace must be the repository root, which has the mapper in node_modules.
const workspace = new URL('../../../', import.meta.url)
const tsc = new URL('bin/tsc', import.meta.resolve('@typescript/native/package.json'))

const proc = spawn(process.execPath, [fileURLToPath(tsc), '--lsp', '--stdio'], {
  stdio: ['pipe', 'pipe', 'inherit']
})
const connection = createMessageConnection(
  new StreamMessageReader(proc.stdout),
  new StreamMessageWriter(proc.stdin)
)
connection.listen()

after(() => {
  connection.dispose()
  proc.kill()
})

await connection.sendRequest('initialize', {
  processId: process.pid,
  rootUri: workspace.href,
  workspaceFolders: [{ uri: workspace.href, name: 'workspace' }],
  capabilities: {},
  // Content mappers run external code, so the language server only loads them when asked to.
  initializationOptions: { runExternalCode: true }
})
await connection.sendNotification('initialized', {})

/**
 * Open a file in the language server.
 *
 * @param url
 *   The URL of the file to open.
 * @returns
 *   The URI of the opened document.
 */
async function open(url: URL): Promise<string> {
  await connection.sendNotification('textDocument/didOpen', {
    textDocument: {
      uri: url.href,
      languageId: 'typescript',
      version: 1,
      text: await readFile(url, 'utf8')
    }
  })
  return url.href
}

/**
 * Get the diagnostic codes TypeScript reports for a document.
 *
 * @param uri
 *   The URI of the document.
 * @returns
 *   The diagnostic codes.
 */
async function diagnosticCodes(uri: string): Promise<unknown[]> {
  const report = await connection.sendRequest<{ items: Diagnostic[] }>('textDocument/diagnostic', {
    textDocument: { uri }
  })
  return report.items.map((diagnostic) => diagnostic.code)
}

describe('default-extensions', () => {
  const fixture = new URL('../lsp-fixtures/default-extensions/', import.meta.url)
  let moduleTs: string
  let plainTs: string

  before(async () => {
    moduleTs = await open(new URL('module.ts', fixture))
    plainTs = await open(new URL('plain.ts', fixture))
  })

  test('maps .module.css files by default', async () => {
    assert.deepEqual(await diagnosticCodes(moduleTs), [])
  })

  test('resolves definitions to the original CSS', async () => {
    // The position of `red` in `styles.red`.
    const definitions = await connection.sendRequest<Location[]>('textDocument/definition', {
      textDocument: { uri: moduleTs },
      position: { line: 2, character: 34 }
    })

    assert.deepEqual(
      definitions.map(({ range, uri }) => ({ uri, start: range.start })),
      [{ uri: new URL('styles.module.css', fixture).href, start: { line: 0, character: 1 } }]
    )
  })

  test('does not map plain .css files by default', async () => {
    assert.deepEqual(await diagnosticCodes(plainTs), [2307])
  })
})
