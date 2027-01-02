/** Explicaciones que dependen de lo que ha escrito el alumno: dictado y verbos irregulares. */
import { normalize, readings } from './util'

const SMALL = new Set(['a', 'an', 'the', 'to', 'of', 'for', 'at', 'in', 'on', 'and', 'is', 'are', 'am', 'was', 'were', 'do', 'does', 'did', 'have', 'has', 'had', 'will', 'not', 'it', 'you', 'that', 'can', 'would'])
const b = (w: string) => `**${w}**`
const list = (ws: string[]) => ws.map(b).join(', ')

/** Palabras de `x` que no están en `y`, respetando el orden. */
function missing(x: string[], y: string[]): string[] {
  const t = Array.from({ length: x.length + 1 }, () => Array<number>(y.length + 1).fill(0))
  for (let i = x.length - 1; i >= 0; i--) for (let j = y.length - 1; j >= 0; j--) t[i][j] = x[i] === y[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1])
  const out: string[] = []
  let i = 0, j = 0
  while (i < x.length) {
    if (j < y.length && x[i] === y[j]) { i++; j++ } else if (j < y.length && t[i][j + 1] >= t[i + 1][j]) j++
    else out.push(x[i++])
  }
  return out
}

const LONG: [RegExp, string][] = [[/^i'm$/i, 'I am'], [/^won't$/i, 'will not'], [/^can't$/i, 'cannot'], [/^let's$/i, 'let us'], [/^(.+)n't$/i, '$1 not'], [/^(.+)'re$/i, '$1 are'], [/^(.+)'ll$/i, '$1 will'], [/^(.+)'ve$/i, '$1 have']]
/** Formas cortas de la frase cuyo significado no admite dudas ('s y 'd dependen de lo que siga y se dejan fuera). */
export function shortForms(en: string): [short: string, long: string][] {
  return en.split(/\s+/).map(w => w.replace(/[.,!?…;:]+$/, '')).flatMap(w => {
    const f = LONG.find(([r]) => r.test(w))
    return f ? [[w, w.replace(f[0], f[1])] as [string, string]] : []
  })
}

export function dictationWhy(en: string, given: string): string {
  const x = normalize(en).split(' ')
  // «ill» puede ser «enfermo» o «I'll»: se compara con la lectura que más se acerca a la frase.
  const [{ y, lost, extra }] = readings(given).map(r => { const y = r.text.split(' ').filter(Boolean); return { y, lost: missing(x, y), extra: missing(y, x) } }).sort((p, q) => p.lost.length + p.extra.length - q.lost.length - q.extra.length)
  const out: string[] = []
  if (!y.length) out.push('Escúchala otra vez mientras la lees: así unes el sonido con la palabra escrita.')
  else {
    if (lost.length) out.push(`Te ha faltado: ${list(lost)}.`)
    if (extra.length) out.push(`En la frase no está: ${list(extra)}.`)
    if (lost.length && lost.every(w => SMALL.has(w))) out.push('Son palabras pequeñas que se dicen muy flojo y pegadas a la de al lado, por eso cuesta oírlas.')
    else if (lost.length) out.push('Vuelve a escucharla despacio y busca esas palabras.')
  }
  const s = shortForms(en)
  if (s.length) out.push(`${s.map(([k, l]) => `${b(k)} es la forma corta de ${b(l)}`).join('; ')}. Al hablar casi siempre se usa la corta.`)
  else if (!lost.length && !extra.length) {
    const small = [...new Set(x.filter(w => SMALL.has(w)))].slice(0, 3)
    out.push(small.length ? `La has pillado entera, también las palabras pequeñas (${list(small)}), que suenan muy flojas.` : 'Has reconocido todas las palabras, y eso que al hablar van unidas unas con otras.')
  }
  return out.join(' ')
}

/** Por qué el verbo es así y qué ha fallado en cada casilla. */
export function verbWhy([inf, past, part]: readonly string[], a: string, p: string): { why: string; fix: string } {
  const has = (x: string, sol: string) => sol.split('/').includes(normalize(x)) || normalize(x) === normalize(sol)
  const kind = inf === past && past === part ? `${b(inf)} no cambia: las tres formas se escriben igual.`
    : past === part ? 'El pasado y el participio son iguales, así que solo tienes que aprender una forma nueva.'
      : inf === part ? `Solo cambia el pasado. El participio vuelve a ser ${b(inf)}.`
        : 'Las tres formas son distintas. Apréndelas seguidas, como si fuera una canción.'
  const note = inf === 'be' ? ` ${b('Was')} va con I, he, she, it; ${b('were')}, con you, we, they.` : inf === 'get' ? ` ${b('Got')} es lo normal en el Reino Unido; ${b('gotten')}, en Estados Unidos.` : inf === 'read' ? ' Ojo al oído: el pasado y el participio suenan «red».' : ''
  const why = `${kind}${note} El pasado (${b(past.replace('/', ' o '))}) se usa para algo terminado, por ejemplo con ${b('yesterday')}. El participio (${b(part.replace('/', ' o '))}) va detrás de ${b('have')}.`
  const box = (name: string, x: string, sol: string) => {
    if (has(x, sol)) return ''
    const s = b(sol.replace('/', ' o '))
    if (!x.trim()) return `Has dejado en blanco el ${name}: es ${s}.`
    const g = b(x.trim())
    if (/ed$/.test(normalize(x))) return `En el ${name} has puesto ${g}, con el -ed de los verbos regulares. ${b(inf)} es irregular y no sigue esa regla: es ${s}.`
    return `En el ${name} has puesto ${g} y es ${s}.`
  }
  const swapped = !has(a, past) && !has(p, part) && has(a, part) && has(p, past)
  return { why, fix: swapped ? 'Las has puesto al revés: primero va el pasado y después el participio.' : [box('pasado', a, past), box('participio', p, part)].filter(Boolean).join(' ') }
}
