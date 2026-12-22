import { mergeProps } from '@zag-js/solid'
import { createMemo, Show } from 'solid-js'
import { splitProps } from '../../utils/split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useSelectContext } from './use-select-context.ts'

export interface SelectEmptyBaseProps extends PolymorphicProps<'div'> {}
export interface SelectEmptyProps extends HTMLProps<'div'>, SelectEmptyBaseProps {}

export const SelectEmpty = (props: SelectEmptyProps) => {
  const [localProps, restProps] = splitProps(props, ['children'])
  const select = useSelectContext()
  const isEmpty = createMemo(() => select().collection.size === 0)
  const mergedProps = mergeProps(() => select().getEmptyProps(), restProps)

  // the element stays mounted so the live region is already known to screen
  // readers when the message appears; only the children are conditional
  return (
    <ark.div {...mergedProps}>
      <Show when={isEmpty()}>{localProps.children}</Show>
    </ark.div>
  )
}
