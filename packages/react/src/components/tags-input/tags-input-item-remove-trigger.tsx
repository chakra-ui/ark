'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useTagsInputContext } from './use-tags-input-context.ts'
import { useTagsInputItemPropsContext } from './use-tags-input-item-props-context.ts'

export interface TagsInputItemRemoveTriggerBaseProps extends PolymorphicProps {}
export interface TagsInputItemRemoveTriggerProps extends HTMLProps<'button'>, TagsInputItemRemoveTriggerBaseProps {}

export const TagsInputItemRemoveTrigger = forwardRef<HTMLButtonElement, TagsInputItemRemoveTriggerProps>(
  (props, ref) => {
    const tagsInput = useTagsInputContext()
    const itemProps = useTagsInputItemPropsContext()
    const mergedProps = mergeProps(tagsInput.getItemRemoveTriggerProps(itemProps), props)

    return <ark.button {...mergedProps} ref={ref} />
  },
)

TagsInputItemRemoveTrigger.displayName = 'TagsInputItemRemoveTrigger'
