'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { type UseFileUploadProps, useFileUpload } from './use-file-upload.ts'
import { FileUploadProvider } from './use-file-upload-context.ts'
import type { RootState } from '@zag-js/file-upload'

export interface FileUploadRootState extends RootState {}

export interface FileUploadRootBaseProps extends UseFileUploadProps, PolymorphicProps<FileUploadRootState> {}
export interface FileUploadRootProps extends HTMLProps<'div'>, FileUploadRootBaseProps {}

const splitRootProps = createSplitProps<UseFileUploadProps>()

export const FileUploadRoot = forwardRef<HTMLDivElement, FileUploadRootProps>((props, ref) => {
  const [useFileUploadProps, localProps] = splitRootProps(props, [
    'accept',
    'acceptedFiles',
    'allowDrop',
    'capture',
    'defaultAcceptedFiles',
    'directory',
    'disabled',
    'form',
    'id',
    'ids',
    'invalid',
    'locale',
    'maxFiles',
    'maxFileSize',
    'minFileSize',
    'multiple',
    'name',
    'onFileAccept',
    'onFileChange',
    'onFileReject',
    'onFileRemove',
    'pageDropBehavior',
    'readOnly',
    'required',
    'translations',
    'transformFiles',
    'validate',
  ])
  const fileUpload = useFileUpload(useFileUploadProps)
  const mergedProps = mergeProps(fileUpload.getRootProps(), localProps)

  return (
    <FileUploadProvider value={fileUpload}>
      <ark.div {...mergedProps} ref={ref} state={fileUpload.getRootState()} />
    </FileUploadProvider>
  )
})

FileUploadRoot.displayName = 'FileUploadRoot'
