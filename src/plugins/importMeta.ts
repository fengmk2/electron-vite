import type { Plugin } from 'vite'

// Extended Plugin interface to include Rollup's resolveImportMeta hook
// This hook exists in Rollup (Vite 5-7) but may not be typed in Rolldown (Vite 8+)
interface PluginWithResolveImportMeta extends Plugin {
  resolveImportMeta?: (property: string | null, options: { format: string }) => string | null
}

export default function importMetaPlugin(): Plugin {
  const plugin: PluginWithResolveImportMeta = {
    name: 'vite:import-meta',
    apply: 'build',
    enforce: 'pre',
    resolveImportMeta(property, { format }): string | null {
      if (property === 'url' && format === 'cjs') {
        return `require("url").pathToFileURL(__filename).href`
      }
      if (property === 'filename' && format === 'cjs') {
        return `__filename`
      }
      if (property === 'dirname' && format === 'cjs') {
        return `__dirname`
      }
      return null
    }
  }
  return plugin as Plugin
}
