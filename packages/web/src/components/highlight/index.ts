import { HighlightElement } from './root.js'

export { HighlightElement }
export type { HighlightChunk, HighlightWordProps as HighlightProps } from '@zag-js/utils/search'

declare global {
  interface HTMLElementTagNameMap {
    'ark-highlight': HighlightElement
  }
}
