'use client'

import { getFuzzyMatchRanges, type HighlightChunk, highlightRanges } from '@zag-js/utils/search'
import { useMemo } from 'react'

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

export const useHighlightFuzzy = (props: UseHighlightFuzzyProps): HighlightChunk[] => {
  const { text } = props
  const query = Array.isArray(props.query) ? props.query.join(' ') : props.query
  return useMemo(() => highlightRanges({ text, ranges: getFuzzyMatchRanges(text, query) }), [text, query])
}
