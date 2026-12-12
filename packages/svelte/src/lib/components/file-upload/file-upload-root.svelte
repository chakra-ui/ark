<script module lang="ts">
  import type { RootState } from '@zag-js/file-upload'
  import type { Assign, HTMLProps, Optional, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { UseFileUploadProps } from './use-file-upload.svelte.ts'

  export interface FileUploadRootState extends RootState {}
  export interface FileUploadRootBaseProps
    extends Optional<UseFileUploadProps, 'id'>, PolymorphicProps<'div', FileUploadRootState>, RefAttribute {}
  export interface FileUploadRootProps extends Assign<HTMLProps<'div'>, FileUploadRootBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { createSplitProps } from '../../utils/create-split-props.ts'
  import { Ark } from '../factory/index.ts'
  import { FileUploadProvider } from './use-file-upload-context.ts'
  import { useFileUpload } from './use-file-upload.svelte.ts'

  let { ref = $bindable(null), acceptedFiles = $bindable(), ...props }: FileUploadRootProps = $props()
  const providedId = $props.id()

  const [useFileUploadProps, localProps] = $derived(
    createSplitProps<Optional<UseFileUploadProps, 'id'>>()(props, [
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
    ]),
  )

  const resolvedProps = $derived<UseFileUploadProps>({
    ...useFileUploadProps,
    id: useFileUploadProps.id ?? providedId,
    acceptedFiles,
    onFileChange: (details) => {
      useFileUploadProps.onFileChange?.(details)
      if (acceptedFiles !== undefined) acceptedFiles = details.acceptedFiles
    },
  })

  const fileUpload = useFileUpload(() => resolvedProps)
  const mergedProps = $derived(mergeProps(fileUpload().getRootProps(), localProps))

  FileUploadProvider(fileUpload)
</script>

<Ark as="div" bind:ref {...mergedProps} state={fileUpload().getRootState()} />
