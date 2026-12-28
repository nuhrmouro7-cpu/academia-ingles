import { useSyncExternalStore } from 'react'

/**
 * Rutas por hash (#/academia). La ruta también vive en memoria, así la web funciona
 * igual en GitHub Pages, abierta como archivo o incrustada en otra página.
 */
const read = () => { const h = decodeURIComponent(window.location.hash.replace(/^#/, '')); return h.startsWith('/') ? h : '/' }
let cur = typeof window === 'undefined' ? '/' : read()
const subs = new Set<() => void>()
const emit = () => subs.forEach(f => f())
export function navigate(path: string) {
  if (path === cur) return
  cur = path
  try { window.location.hash = path } catch { /* sin barra de direcciones */ }
  emit()
}
if (typeof window !== 'undefined') {
  window.addEventListener('hashchange', () => { const n = read(); if (n !== cur) { cur = n; emit() } })
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return
    const a = (e.target as Element).closest?.('a[href^="#/"]')
    if (a) { e.preventDefault(); navigate(a.getAttribute('href')!.slice(1)) }
  })
}
export const usePath = () => useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => cur)
export const href = (p: string) => '#' + p
