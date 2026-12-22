import { getFuzzyMatchRanges, type HighlightChunk, highlightRanges } from '@zag-js/utils/search'
import type { Accessor } from 'solid-js'
import { createMemo } from 'solid-js'
import type { MaybeAccessor } from '../../types.ts'
import { runIfFn } from '../../utils/run-if-fn.ts'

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

export const useHighlightFuzzy = (props: MaybeAccessor<UseHighlightFuzzyProps>): Accessor<HighlightChunk[]> => {
  return createMemo(() => {
    const { text, query } = runIfFn(props)
    const value = Array.isArray(query) ? query.join(' ') : query
    return highlightRanges({ text, ranges: getFuzzyMatchRanges(text, value) })
  })
}
