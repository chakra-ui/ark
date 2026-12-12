import type { ItemState } from '@zag-js/segmented-control'
import type { ComputedRef } from 'vue'
import { createContext } from '../../utils/create-context.ts'

export interface UseSegmentGroupItemContext extends ComputedRef<ItemState> {}

export const [SegmentGroupItemProvider, useSegmentGroupItemContext] =
  createContext<UseSegmentGroupItemContext>('SegmentGroupItemContext')
