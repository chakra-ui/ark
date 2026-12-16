import type { ModalMode } from '@zag-js/dialog'
import { str } from '../../utils/attrs.js'
export const root = 'ark-dialog'

export const modalOf = (el: Element): ModalMode => {
  const value = el.getAttribute('modal')
  return value === 'trap-focus' ? value : value !== 'false'
}

export const focusEl = (el: Element, name: string) => {
  const selector = str(el, name)
  if (selector === 'false') return false
  return selector
    ? () =>
        el.querySelector<HTMLElement>(selector) ?? (el.getRootNode() as ParentNode).querySelector<HTMLElement>(selector)
    : undefined
}
