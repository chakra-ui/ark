import type { ChipProps } from '@zag-js/combobox'
import { createContext } from '../../utils/create-context.ts'

export interface UseComboboxChipPropsContext extends ChipProps {}

export const [ComboboxChipPropsProvider, useComboboxChipPropsContext] =
  createContext<UseComboboxChipPropsContext>('ComboboxChipPropsContext')
