import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useFileUploadContext } from './use-file-upload-context.ts'
import { useFileUploadItemPropsContext } from './use-file-upload-item-props-context.ts'

export interface FileUploadItemRemoveTriggerBaseProps extends PolymorphicProps<'button'> {}
export interface FileUploadItemRemoveTriggerProps extends HTMLProps<'button'>, FileUploadItemRemoveTriggerBaseProps {}

export const FileUploadItemRemoveTrigger = (props: FileUploadItemRemoveTriggerProps) => {
  const fileUpload = useFileUploadContext()
  const itemProps = useFileUploadItemPropsContext()
  const mergedProps = mergeProps(() => fileUpload().getItemRemoveTriggerProps(itemProps()), props)

  return <ark.button {...mergedProps} />
}
