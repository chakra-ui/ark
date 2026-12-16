'use client'

import { type HighlightChunk, type HighlightWordProps, highlightWord } from '@zag-js/highlight-word'
import { useMemo } from 'react'

export interface UseHighlightProps extends HighlightWordProps {}

export const useHighlight = (props: UseHighlightProps): HighlightChunk[] => {
  const key = JSON.stringify(props)
  return useMemo(() => highlightWord(JSON.parse(key)), [key])
}

export type { HighlightChunk }
