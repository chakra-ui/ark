import { mergeProps } from '@zag-js/solid'
import { children } from 'solid-js'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useListboxContext } from './use-listbox-context.ts'

interface PlaceholderProps {
  /**
   * Text to display when no value is selected.
   */
  placeholder?: string
}

export interface ListboxValueTextBaseProps extends PolymorphicProps<'span'>, PlaceholderProps {}
export interface ListboxValueTextProps extends HTMLProps<'span'>, ListboxValueTextBaseProps {}

export const ListboxValueText = (props: ListboxValueTextProps) => {
  const [valueTextProps, localProps] = createSplitProps<PlaceholderProps>()(props, ['placeholder'])
  const listbox = useListboxContext()
  const mergedProps = mergeProps(() => listbox().getValueTextProps(), localProps)
  const resolved = children(() => props.children)

  return <ark.span {...mergedProps}>{resolved() || listbox().valueAsString || valueTextProps.placeholder}</ark.span>
}
