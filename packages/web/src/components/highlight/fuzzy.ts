import { getFuzzyMatchRanges, type HighlightChunk, highlightRanges } from '@zag-js/utils/search'
import { HighlightElement } from './root.js'

/** Marks the letters a fuzzy search matched, like `btn` in `button`, ignoring case and accents */
export class HighlightFuzzyElement extends HighlightElement {
  static override observedAttributes = ['query', 'text']

  override get chunks(): HighlightChunk[] {
    const query = Array.isArray(this.query) ? this.query.join(' ') : this.query
    return highlightRanges({ text: this.text, ranges: getFuzzyMatchRanges(this.text, query) })
  }
}

if (!customElements.get('ark-highlight-fuzzy')) customElements.define('ark-highlight-fuzzy', HighlightFuzzyElement)
