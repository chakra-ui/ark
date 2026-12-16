import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useTagsInputContext } from './use-tags-input-context.ts'
import { useTagsInputItemPropsContext } from './use-tags-input-item-props-context.ts'

export interface TagsInputItemRemoveTriggerBaseProps extends PolymorphicProps<'button'> {}
export interface TagsInputItemRemoveTriggerProps extends HTMLProps<'button'>, TagsInputItemRemoveTriggerBaseProps {}

export const TagsInputItemRemoveTrigger = (props: TagsInputItemRemoveTriggerProps) => {
  const api = useTagsInputContext()
  const itemProps = useTagsInputItemPropsContext()
  const mergedProps = mergeProps(() => api().getItemRemoveTriggerProps(itemProps), props)

  return <ark.button {...mergedProps} />
}
