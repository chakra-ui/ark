import type { Accessor, Optional } from '$lib/types.js'
import * as datePicker from '@zag-js/date-picker'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/svelte'
import { type MaybeFunction, runIfFn } from '@zag-js/utils'
import { usePopupParentContext } from '$lib/utils/popup-parent'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.js'
import { useFieldContext } from '../field/index.ts'

export interface UseDatePickerProps extends Omit<datePicker.Props, 'dir' | 'field' | 'getRootNode' | 'parentId'> {}

export interface UseDatePickerReturn extends Accessor<datePicker.Api<PropTypes> & { id: string | undefined }> {}

export const useDatePicker = (props: MaybeFunction<UseDatePickerProps>): UseDatePickerReturn => {
  const env = useEnvironmentContext()
  const parentId = usePopupParentContext()
  const locale = useLocaleContext()
  const field = useFieldContext()

  const machineProps = $derived.by(() => {
    const resolvedProps = runIfFn(props)
    return {
      dir: locale().dir,
      locale: locale().locale,
      getRootNode: env().getRootNode,
      parentId: parentId?.(),
      field: field?.(),
      ...resolvedProps,
    }
  })

  const service = useMachine(datePicker.machine, () => machineProps)
  const api = $derived({ ...datePicker.connect(service, normalizeProps), id: service.scope.id })

  return () => api
}
