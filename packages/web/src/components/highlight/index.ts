import { HighlightFuzzyElement } from './fuzzy.js'
import { HighlightElement } from './root.js'

export { HighlightElement, HighlightFuzzyElement }
export type { HighlightChunk, HighlightWordProps as HighlightProps } from '@zag-js/utils/search'

declare global {
  interface HTMLElementTagNameMap {
    'ark-highlight': HighlightElement
    'ark-highlight-fuzzy': HighlightFuzzyElement
  }
}
