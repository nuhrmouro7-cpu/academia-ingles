import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** Mete CSS y JS dentro de index.html: la web es un solo archivo que se puede alojar en cualquier sitio. */
const single = (): Plugin => ({
  name: 'un-solo-archivo', enforce: 'post',
  generateBundle(_, b) {
    const html = b['index.html']
    if (html?.type !== 'asset') return
    let s = String(html.source)
    for (const [k, f] of Object.entries(b)) {
      if (f.type === 'chunk') { s = s.replace(/<script type="module"[^>]*><\/script>/, ''); s = s.replace('</body>', () => `<script type="module">${f.code.replaceAll('</script', '<\\/script')}</script>\n</body>`); delete b[k] }
      else if (k.endsWith('.css')) { s = s.replace(/<link rel="stylesheet"[^>]*href="\.\/assets[^>]*>/, () => `<style>${f.source}</style>`); delete b[k] }
    }
    html.source = s
  },
})

export default defineConfig({ base: './', plugins: [react(), single()], test: { environment: 'node', include: ['src/**/*.test.ts'] } } as Parameters<typeof defineConfig>[0])
