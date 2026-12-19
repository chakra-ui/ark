import type { ChipProps } from '@zag-js/combobox'
import { createContext } from '../../utils/create-context.ts'

export const [ComboboxChipPropsProvider, useComboboxChipPropsContext] = createContext<ChipProps>({
  hookName: 'useComboboxChipPropsContext',
  providerName: '<ComboboxChipPropsProvider />',
})
