import { useEnvironmentContext } from '$lib/providers/environment'
import { useLocaleContext } from '$lib/providers/locale'
import type { Accessor } from '$lib/types'
import * as fileUpload from '@zag-js/file-upload'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/svelte'
import { type MaybeFunction, runIfFn } from '@zag-js/utils'
import { useFieldContext } from '../field/index.ts'

export interface UseFileUploadProps extends Omit<fileUpload.Props, 'dir' | 'field' | 'getRootNode'> {}
export interface UseFileUploadReturn extends Accessor<fileUpload.Api<PropTypes>> {}

export const useFileUpload = (props: MaybeFunction<UseFileUploadProps>): UseFileUploadReturn => {
  const env = useEnvironmentContext()
  const locale = useLocaleContext()
  const field = useFieldContext()

  const machineProps = $derived.by(() => {
    const resolvedProps = runIfFn(props)
    return {
      ids: {
        label: field?.()?.ids.label,
        hiddenInput: field?.()?.ids.control,
      },
      dir: locale().dir,
      locale: locale().locale,
      disabled: field?.()?.disabled,
      invalid: field?.()?.invalid,
      readOnly: field?.()?.readOnly,
      required: field?.()?.required,
      getRootNode: env().getRootNode,
      field: field?.(),
      ...resolvedProps,
    }
  })

  const service = useMachine(fileUpload.machine, () => machineProps)
  const api = $derived(fileUpload.connect(service, normalizeProps))
  return () => api
}
