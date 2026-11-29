import type * as numberFlow from '@zag-js/number-flow'
import { spreadProps } from '@zag-js/vanilla'

export const root = 'ark-number-flow'
export const segmentsTag = 'ark-number-flow-segments'

const span = () => document.createElement('span')

function renderDigit(api: numberFlow.Api, node: HTMLElement, segment: numberFlow.DigitSegment, id: string) {
  spreadProps(node, api.getDigitProps({ segment }), id)
  renderTrack(api, node, segment, id)
}

export function renderTrack(api: numberFlow.Api, node: HTMLElement, segment: numberFlow.DigitSegment, id: string) {
  const track = (node.firstElementChild as HTMLElement | null) ?? node.appendChild(span())
  spreadProps(track, api.getDigitTrackProps({ segment }), id)
  while (track.children.length > api.digitCells.length) track.lastElementChild!.remove()
  api.digitCells.forEach((cell, index) => {
    const cellNode = (track.children[index] as HTMLElement | undefined) ?? track.appendChild(span())
    spreadProps(cellNode, api.getDigitCellProps({ segment, cell }), id)
    if (cellNode.textContent !== cell.glyph) cellNode.textContent = cell.glyph
  })
}

function renderSymbol(api: numberFlow.Api, node: HTMLElement, segment: numberFlow.SymbolSegment, id: string) {
  spreadProps(node, api.getSymbolProps({ segment }), id)
  if (node.textContent !== segment.value) node.textContent = segment.value
}

/** Digits take the `Intl.NumberFormat` part type they came from, so templates match them like symbols. */
const typeOf = (segment: numberFlow.Segment) =>
  segment.kind === 'symbol' ? segment.type : segment.place < 0 ? 'fraction' : 'integer'

const matches = (template: HTMLTemplateElement, segment: numberFlow.Segment) => {
  const kind = template.getAttribute('kind')
  const type = template.getAttribute('type')
  if (kind && kind !== segment.kind) return false
  return !type || type.split(/\s+/).includes(typeOf(segment))
}

const segments = new WeakMap<Element, numberFlow.Segment>()

/** The segment stamped onto `el` or one of its ancestors by `<ark-number-flow-segments>`. */
export function segmentOf(el: HTMLElement): numberFlow.Segment | undefined {
  for (let node: HTMLElement | null = el; node && node.localName !== segmentsTag; node = node.parentElement) {
    const segment = segments.get(node)
    if (segment) return segment
  }
}

const nodes = new WeakMap<HTMLElement, Map<string, HTMLElement>>()

export function renderSegments(api: numberFlow.Api, el: HTMLElement, id: string) {
  const templates = Array.from(el.querySelectorAll<HTMLTemplateElement>(':scope > template')).filter(
    (template) => template.content.firstElementChild,
  )
  const prev = nodes.get(el) ?? new Map<string, HTMLElement>()
  const next = new Map<string, HTMLElement>()
  let anchor: Element | null = null
  for (const segment of api.segments) {
    const index = templates.findIndex((template) => matches(template, segment))
    const template = templates[index]
    const key = `${index}:${segment.kind}:${segment.key}`
    let node = prev.get(key)
    if (template) {
      node ??= template.content.firstElementChild!.cloneNode(true) as HTMLElement
      // Set before the node connects, so a stamped part reads its segment on its first render
      segments.set(node, segment)
    } else {
      node ??= span()
      if (segment.kind === 'digit') renderDigit(api, node, segment, id)
      else renderSymbol(api, node, segment, id)
    }
    const expected: Element | null = anchor ? anchor.nextElementSibling : el.firstElementChild
    if (expected !== node) anchor ? anchor.after(node) : el.prepend(node)
    anchor = node
    next.set(key, node)
  }
  for (const [key, node] of prev) if (!next.has(key)) node.remove()
  nodes.set(el, next)
}
