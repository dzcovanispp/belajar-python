import hljs from 'highlight.js/lib/core'
import python from 'highlight.js/lib/languages/python'

hljs.registerLanguage('python', python)

export interface CodeSegment {
  text: string
  className?: string
}

/**
 * Pecah kode Python jadi potongan per baris biar tiap baris bisa diberi warna
 * sintaks sekaligus diperlakukan sendiri (diklik, disorot, dsb).
 */
export function highlightPerLine(code: string): CodeSegment[][] {
  const html = hljs.highlight(code, { language: 'python' }).value
  const root = new DOMParser().parseFromString(
    `<div>${html}</div>`,
    'text/html',
  ).body.firstElementChild as HTMLElement | null

  const result: CodeSegment[][] = [[]]
  if (!root) return result

  const push = (text: string, className?: string) => {
    if (!text) return
    const parts = text.split('\n')
    parts.forEach((part, index) => {
      if (index > 0) result.push([])
      if (part) result[result.length - 1].push({ text: part, className })
    })
  }

  const walk = (node: Node, className?: string) => {
    if (node.nodeType === Node.TEXT_NODE) {
      push(node.textContent ?? '', className)
      return
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return
    const el = node as HTMLElement
    const cls =
      [className, ...el.className.split(' ')].filter(Boolean).join(' ') ||
      undefined
    if (el.tagName === 'BR') {
      result.push([])
      return
    }
    el.childNodes.forEach((child) => walk(child, cls))
  }

  root.childNodes.forEach((node) => walk(node))
  return result
}
