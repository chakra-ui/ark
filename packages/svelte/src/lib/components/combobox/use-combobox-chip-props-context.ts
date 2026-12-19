import type { Accessor } from '$lib/types'
import { createContext } from '$lib/utils/create-context'
import type { ChipProps } from '@zag-js/combobox'

export interface UseComboboxChipPropsContext extends Accessor<ChipProps> {}

export const [ComboboxChipPropsProvider, useComboboxChipPropsContext] = createContext<UseComboboxChipPropsContext>({
  name: 'ComboboxChipPropsContext',
  hookName: 'useComboboxChipPropsContext',
  providerName: '<ComboboxChipPropsProvider />',
})
