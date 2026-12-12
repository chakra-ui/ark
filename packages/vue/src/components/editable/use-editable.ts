import * as editable from '@zag-js/editable'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/vue'
import { type ComputedRef, type MaybeRefOrGetter, computed, toValue, useId } from 'vue'
import { DEFAULT_ENVIRONMENT, DEFAULT_LOCALE, useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { EmitFn, Optional } from '../../types.ts'
import { cleanProps } from '../../utils/clean-props.ts'
import { useFieldContext } from '../field/index.ts'
import type { RootEmits } from './editable.ts'

export interface UseEditableProps extends Optional<Omit<editable.Props, 'dir' | 'getRootNode'>, 'id'> {}

export interface UseEditableReturn extends ComputedRef<editable.Api<PropTypes>> {}

export const useEditable = (props: MaybeRefOrGetter<UseEditableProps>, emit?: EmitFn<RootEmits>): UseEditableReturn => {
  const id = useId()
  const env = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const locale = useLocaleContext(DEFAULT_LOCALE)
  const field = useFieldContext()

  const context = computed<editable.Props>(() => {
    const localeProps = toValue<UseEditableProps>(props)

    return {
      id,
      ids: {
        input: field?.value.ids.control,
      },
      disabled: field?.value.disabled,
      canEdit: field?.value.readOnly ? () => false : undefined,
      dir: locale.value.dir,
      getRootNode: env?.value.getRootNode,
      ...cleanProps(localeProps),
      onEditingValueChange: (details) => {
        emit?.('editingValueChange', details)
        emit?.('update:editingValue', details.editingValue)
        localeProps.onEditingValueChange?.(details)
      },
      onCommit: (details) => {
        emit?.('commit', details)
        localeProps.onCommit?.(details)
      },
      onCancel: (details) => {
        emit?.('cancel', details)
        localeProps.onCancel?.(details)
      },
      onInteractOutside: (details) => {
        emit?.('interactOutside', details)
        localeProps.onInteractOutside?.(details)
      },
    }
  })

  const service = useMachine(editable.machine, context)
  return computed(() => editable.connect(service, normalizeProps))
}
