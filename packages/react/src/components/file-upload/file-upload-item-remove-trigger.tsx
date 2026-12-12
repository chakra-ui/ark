'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useFileUploadContext } from './use-file-upload-context.ts'
import { useFileUploadItemPropsContext } from './use-file-upload-item-props-context.ts'

export interface FileUploadItemRemoveTriggerBaseProps extends PolymorphicProps {}
export interface FileUploadItemRemoveTriggerProps extends HTMLProps<'button'>, FileUploadItemRemoveTriggerBaseProps {}

export const FileUploadItemRemoveTrigger = forwardRef<HTMLButtonElement, FileUploadItemRemoveTriggerProps>(
  (props, ref) => {
    const fileUpload = useFileUploadContext()
    const itemProps = useFileUploadItemPropsContext()
    const mergedProps = mergeProps(fileUpload.getItemRemoveTriggerProps(itemProps), props)

    return <ark.button {...mergedProps} ref={ref} />
  },
)

FileUploadItemRemoveTrigger.displayName = 'FileUploadItemRemoveTrigger'
