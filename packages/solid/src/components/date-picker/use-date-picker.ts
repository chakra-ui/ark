import * as datePicker from '@zag-js/date-picker'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/solid'
import { type Accessor, createMemo, createUniqueId } from 'solid-js'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.tsx'
import { usePopupParentContext } from '../../utils/popup-parent.ts'
import type { MaybeAccessor, Optional } from '../../types.ts'
import { runIfFn } from '../../utils/run-if-fn.ts'
import { useFieldContext } from '../field/index.tsx'

export interface UseDatePickerProps extends Optional<
  Omit<datePicker.Props, 'dir' | 'field' | 'getRootNode' | 'parentId'>,
  'id'
> {}
export interface UseDatePickerReturn extends Accessor<datePicker.Api<PropTypes> & { id: string | undefined }> {}

export const useDatePicker = (props?: MaybeAccessor<UseDatePickerProps>): UseDatePickerReturn => {
  const id = createUniqueId()
  const parentId = usePopupParentContext()
  const locale = useLocaleContext()
  const environment = useEnvironmentContext()
  const field = useFieldContext()

  const machineProps = createMemo<datePicker.Props>(() => ({
    parentId,
    dir: locale().dir,
    locale: locale().locale,
    getRootNode: environment().getRootNode,
    field: field?.(),
    ...runIfFn(props),
    id: runIfFn(props)?.id ?? id,
  }))

  const service = useMachine(datePicker.machine, machineProps)
  return createMemo(() => ({ ...datePicker.connect(service, normalizeProps), id: service.scope.id }))
}
