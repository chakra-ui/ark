import type { ItemProps } from '@zag-js/segmented-control'
import { createContext } from '../../utils/create-context.ts'

export interface UseSegmentGroupItemPropsContext extends ItemProps {}

export const [SegmentGroupItemPropsProvider, useSegmentGroupItemPropsContext] =
  createContext<UseSegmentGroupItemPropsContext>('SegmentGroupItemPropsContext')
