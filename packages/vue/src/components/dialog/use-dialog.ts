import * as dialog from '@zag-js/dialog'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/vue'
import { type ComputedRef, type MaybeRefOrGetter, computed, toValue, useId } from 'vue'
import { DEFAULT_ENVIRONMENT, DEFAULT_LOCALE, useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import { usePopupParentContext } from '../../utils/popup-parent.ts'
import type { EmitFn, Optional } from '../../types.ts'
import { cleanProps } from '../../utils/clean-props.ts'
import type { RootEmits } from './dialog.ts'

export interface UseDialogProps extends Optional<Omit<dialog.Props, 'dir' | 'getRootNode' | 'parentId'>, 'id'> {}
export interface UseDialogReturn extends ComputedRef<dialog.Api<PropTypes> & { id: string | undefined }> {}

export const useDialog = (props: MaybeRefOrGetter<UseDialogProps> = {}, emit?: EmitFn<RootEmits>) => {
  const id = useId()
  const parentId = usePopupParentContext()
  const env = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const locale = useLocaleContext(DEFAULT_LOCALE)

  const context = computed<dialog.Props>(() => {
    const localeProps = toValue<UseDialogProps>(props)

    return {
      id,
      parentId,
      dir: locale.value.dir,
      getRootNode: env?.value.getRootNode,
      ...cleanProps(localeProps),
      onOpenChange: (details) => {
        emit?.('openChange', details)
        emit?.('update:open', details.open)
        localeProps.onOpenChange?.(details)
      },
      onTriggerValueChange: (details) => {
        emit?.('triggerValueChange', details)
        emit?.('update:triggerValue', details.value)
        localeProps.onTriggerValueChange?.(details)
      },
    }
  })

  const service = useMachine(dialog.machine, context)
  return computed(() => ({ ...dialog.connect(service, normalizeProps), id: service.scope.id }))
}
