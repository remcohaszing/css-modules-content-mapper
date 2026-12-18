import type { ExtensionAPI } from '@typescript/native/vscode'
import type { Disposable, ExtensionContext } from 'vscode'

// eslint-disable-next-line import-x/no-extraneous-dependencies
import css from 'css-modules-content-mapper/package.json'
// eslint-disable-next-line import-x/no-extraneous-dependencies
import less from 'less-content-mapper/package.json'
// eslint-disable-next-line import-x/no-extraneous-dependencies
import sass from 'sass-content-mapper/package.json'
import { extensions } from 'vscode'

/**
 * Activate the VSCode extension.
 *
 * @param context
 *   The VSCode extension context.
 */
export async function activate(context: ExtensionContext): Promise<undefined> {
  let contentMapper: Disposable | undefined

  /**
   * Unregister the content mappers.
   */
  function unregister(): undefined {
    contentMapper?.dispose()
    contentMapper = undefined
  }

  /**
   * Register the content mappers.
   */
  async function register(): Promise<undefined> {
    const extension = extensions.getExtension<ExtensionAPI>('TypeScriptTeam.native-preview')

    if (!extension) {
      unregister()
      return
    }

    if (contentMapper) {
      return
    }

    const tsAPI = await extension.activate()

    if (!tsAPI) {
      return
    }

    contentMapper ||= tsAPI.registerContentMappers(
      context.extension.id,
      [css, less, sass].map((pkg) => ({
        extensions: pkg.typescript.contentMapper.extensions,
        inferredProjectContribution: {
          manifest: {
            ...pkg.typescript.contentMapper,
            name: pkg.name,
            version: pkg.version,
            cwd: extension.extensionUri,
            exec: [process.execPath, context.asAbsolutePath(`dist/${pkg.name}.js`)]
          }
        }
      }))
    )
  }

  context.subscriptions.push({ dispose: unregister }, extensions.onDidChange(register))
  await register()
}
