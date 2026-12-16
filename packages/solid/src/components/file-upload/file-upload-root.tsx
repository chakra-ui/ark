import type { RootState } from '@zag-js/file-upload'
import { mergeProps } from '@zag-js/solid'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { type UseFileUploadProps, useFileUpload } from './use-file-upload.ts'
import { FileUploadProvider } from './use-file-upload-context.ts'

export interface FileUploadRootState extends RootState {}

export interface FileUploadRootBaseProps extends UseFileUploadProps, PolymorphicProps<'div', FileUploadRootState> {}
export interface FileUploadRootProps extends HTMLProps<'div'>, FileUploadRootBaseProps {}

export const FileUploadRoot = (props: FileUploadRootProps) => {
  const [fileUploadProps, localProps] = createSplitProps<UseFileUploadProps>()(props, [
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

  const fileUpload = useFileUpload(fileUploadProps)
  const mergedProps = mergeProps(() => fileUpload().getRootProps(), localProps)

  return (
    <FileUploadProvider value={fileUpload}>
      <ark.div {...mergedProps} state={fileUpload().getRootState()} />
    </FileUploadProvider>
  )
}
