import * as colorPicker from '@zag-js/color-picker'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/solid'
import { type Accessor, createMemo, createUniqueId } from 'solid-js'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.tsx'
import { usePopupParentContext } from '../../utils/popup-parent.ts'
import type { MaybeAccessor, Optional } from '../../types.ts'
import { runIfFn } from '../../utils/run-if-fn.ts'
import { useFieldContext } from '../field/index.tsx'

export interface UseColorPickerProps extends Optional<
  Omit<colorPicker.Props, 'dir' | 'field' | 'getRootNode' | 'parentId'>,
  'id'
> {}
export interface UseColorPickerReturn extends Accessor<colorPicker.Api<PropTypes> & { id: string | undefined }> {}

export const useColorPicker = (props?: MaybeAccessor<UseColorPickerProps>): UseColorPickerReturn => {
  const id = createUniqueId()
  const parentId = usePopupParentContext()
  const locale = useLocaleContext()
  const environment = useEnvironmentContext()
  const field = useFieldContext()

  const machineProps = createMemo<colorPicker.Props>(() => ({
    parentId,
    ids: {
      label: field?.().ids.label,
      hiddenInput: field?.().ids.control,
    },
    dir: locale().dir,
    getRootNode: environment().getRootNode,
    field: field?.(),
    ...runIfFn(props),
    id: runIfFn(props)?.id ?? id,
  }))

  const service = useMachine(colorPicker.machine, machineProps)
  return createMemo(() => ({ ...colorPicker.connect(service, normalizeProps), id: service.scope.id }))
}
