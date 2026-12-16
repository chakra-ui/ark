import { useEnvironmentContext } from '$lib/providers/environment'
import { useLocaleContext } from '$lib/providers/locale'
import type { Accessor } from '$lib/types'
import * as colorPicker from '@zag-js/color-picker'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/svelte'
import { type MaybeFunction, runIfFn } from '@zag-js/utils'
import { usePopupParentContext } from '$lib/utils/popup-parent'
import { useFieldContext } from '../field/index.ts'

export interface UseColorPickerProps extends Omit<colorPicker.Props, 'dir' | 'field' | 'getRootNode' | 'parentId'> {}

export interface UseColorPickerReturn extends Accessor<colorPicker.Api<PropTypes> & { id: string | undefined }> {}

export const useColorPicker = (props: MaybeFunction<UseColorPickerProps>): UseColorPickerReturn => {
  const env = useEnvironmentContext()
  const parentId = usePopupParentContext()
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
      getRootNode: env().getRootNode,
      field: field?.(),
      parentId: parentId?.(),
      ...resolvedProps,
    }
  })

  const service = useMachine(colorPicker.machine, () => machineProps)
  const api = $derived({ ...colorPicker.connect(service, normalizeProps), id: service.scope.id })

  return () => api
}
