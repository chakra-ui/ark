import type { Accessor } from '$lib/types'
import { runIfFn } from '$lib/utils/run-if-fn'
import { getFuzzyMatchRanges, type HighlightChunk, highlightRanges } from '@zag-js/utils/search'
import type { MaybeFunction } from '@zag-js/utils'

export interface UseHighlightFuzzyProps {
  /**
   * The text to highlight
   */
  text: string
  /**
   * The query to match. Marks the letters a fuzzy search matched, like `btn` in `button`,
   * ignoring case and accents. An array is matched word by word.
   */
  query: string | string[]
}

export interface UseHighlightFuzzyReturn extends Accessor<HighlightChunk[]> {}

export const useHighlightFuzzy = (props: MaybeFunction<UseHighlightFuzzyProps>): UseHighlightFuzzyReturn => {
  const chunks = $derived.by(() => {
    const { text, query } = runIfFn(props)
    const value = Array.isArray(query) ? query.join(' ') : query
    return highlightRanges({ text, ranges: getFuzzyMatchRanges(text, value) })
  })
  return () => chunks
}
