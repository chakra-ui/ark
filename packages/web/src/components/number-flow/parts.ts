import type * as numberFlow from '@zag-js/number-flow'

import { definePart, rootOf, type RootElement } from '../../utils/define.js'
import { renderSegments, renderTrack, root, segmentOf } from './shared.js'

const idOf = (el: HTMLElement) => rootOf<RootElement<numberFlow.Api> & HTMLElement>(el, root)?.machineId

export const NumberFlowSegments = definePart<numberFlow.Api>({
  tag: 'ark-number-flow-segments',
  root,
  display: 'contents',
  props: () => ({}),
  render: (api, el) => renderSegments(api, el, idOf(el) ?? ''),
})

const digitOf = (el: HTMLElement) => {
  const segment = segmentOf(el)
  return segment?.kind === 'digit' ? segment : undefined
}

const symbolOf = (el: HTMLElement) => {
  const segment = segmentOf(el)
  return segment?.kind === 'symbol' ? segment : undefined
}

/** A digit stamped from a `<template>` in `<ark-number-flow-segments>`. It renders its own track and cells. */
export const NumberFlowDigit = definePart<numberFlow.Api>({
  tag: 'ark-number-flow-digit',
  root,
  display: 'inline-grid',
  props: (api, el) => {
    const segment = digitOf(el)
    return segment ? api.getDigitProps({ segment }) : {}
  },
  render: (api, el) => {
    const segment = digitOf(el)
    if (segment) renderTrack(api, el, segment, idOf(el) ?? '')
  },
})

/** A symbol stamped from a `<template>` in `<ark-number-flow-segments>`, such as the currency sign or decimal point. */
export const NumberFlowSymbol = definePart<numberFlow.Api>({
  tag: 'ark-number-flow-symbol',
  root,
  display: 'inline-grid',
  props: (api, el) => {
    const segment = symbolOf(el)
    return segment ? api.getSymbolProps({ segment }) : {}
  },
  render: (_, el) => {
    const segment = symbolOf(el)
    if (segment && el.textContent !== segment.value) el.textContent = segment.value
  },
})

export const NumberFlowValueText = definePart<numberFlow.Api>({
  tag: 'ark-number-flow-value-text',
  root,
  props: (api) => api.getValueTextProps(),
  render: (api, el) => {
    if (el.textContent !== api.announcedValueText) el.textContent = api.announcedValueText
  },
})
