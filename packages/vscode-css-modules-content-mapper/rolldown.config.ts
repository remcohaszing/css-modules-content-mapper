import { defineConfig } from 'rolldown'

export default defineConfig({
  external: 'vscode',
  platform: 'node',
  output: {
    cleanDir: true,
    minify: true
  },
  input: {
    'css-modules-content-mapper': '../css-modules-content-mapper/lib/content-mapper.js',
    'less-content-mapper': '../less-content-mapper/lib/content-mapper.js',
    'sass-content-mapper': '../sass-content-mapper/lib/content-mapper.js',
    extension: './src/extension.js'
  }
})
