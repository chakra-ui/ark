import type { ChipProps, ChipState } from '@zag-js/combobox'
import { mergeProps } from '@zag-js/solid'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { ComboboxChipPropsProvider } from './use-combobox-chip-props-context.ts'
import { useComboboxContext } from './use-combobox-context.ts'

export interface ComboboxChipState extends ChipState {}

export interface ComboboxChipBaseProps extends ChipProps, PolymorphicProps<'div', ComboboxChipState> {}
export interface ComboboxChipProps extends HTMLProps<'div'>, ComboboxChipBaseProps {}

export const ComboboxChip = (props: ComboboxChipProps) => {
  const [chipProps, localProps] = createSplitProps<ChipProps>()(props, ['item'])
  const combobox = useComboboxContext()
  const mergedProps = mergeProps(() => combobox().getChipProps(chipProps), localProps)

  return (
    <ComboboxChipPropsProvider value={chipProps}>
      <ark.div {...mergedProps} state={combobox().getChipState(chipProps)} />
    </ComboboxChipPropsProvider>
  )
}
