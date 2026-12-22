import { getFuzzyMatchRanges, highlightRanges } from '@zag-js/utils/search'
import { type ComputedRef, type MaybeRefOrGetter, computed, toValue } from 'vue'
import type { HighlightChunk, UseHighlightFuzzyProps } from './highlight.types.ts'

export const useHighlightFuzzy = (props: MaybeRefOrGetter<UseHighlightFuzzyProps>): ComputedRef<HighlightChunk[]> => {
  return computed(() => {
    const { text, query } = toValue(props)
    const value = Array.isArray(query) ? query.join(' ') : query
    return highlightRanges({ text, ranges: getFuzzyMatchRanges(text, value) })
  })
}

export type { UseHighlightFuzzyProps }
