import * as menu from '@zag-js/menu'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/vue'
import { type ComputedRef, type MaybeRefOrGetter, computed, toValue, useId } from 'vue'
import { DEFAULT_ENVIRONMENT, DEFAULT_LOCALE, useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import { usePopupParentContext } from '../../utils/popup-parent.ts'
import type { EmitFn, Optional } from '../../types.ts'
import { cleanProps } from '../../utils/clean-props.ts'
import { useMenubarContext } from '../menubar/use-menubar-context.ts'
import type { RootEmits } from './menu.ts'
import { useMenuContext } from './use-menu-context.ts'

export interface UseMenuProps extends Optional<
  Omit<menu.Props, 'dir' | 'getRootNode' | 'menubar' | 'parentId'>,
  'id'
> {}

export interface UseMenuReturn {
  api: ComputedRef<menu.Api<PropTypes>>
  machine: menu.Service
  /**
   * The id of the menu's machine, passed to nested popups as their parent.
   */
  id: string | undefined
}

export const useMenu = (props: MaybeRefOrGetter<UseMenuProps> = {}, emit?: EmitFn<RootEmits>): UseMenuReturn => {
  const id = useId()
  const parentId = usePopupParentContext()
  const env = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const locale = useLocaleContext(DEFAULT_LOCALE)

  const parentMenu = useMenuContext()
  const menubar = useMenubarContext()

  const context = computed<menu.Props>(() => {
    const localeProps = toValue<UseMenuProps>(props)

    return {
      id,
      parentId,
      dir: locale.value.dir,
      getRootNode: env?.value.getRootNode,
      ...cleanProps(localeProps),
      menubar: parentMenu?.value ? undefined : menubar?.value.getMenuContext(),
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
      onHighlightChange: (details) => {
        emit?.('highlightChange', details)
        emit?.('update:highlightedValue', details.highlightedValue)
        localeProps.onHighlightChange?.(details)
      },
      onSelect: (details) => {
        emit?.('select', details)
        localeProps.onSelect?.(details)
      },
    }
  })

  const machine = useMachine(menu.machine, context)
  const api = computed(() => menu.connect(machine, normalizeProps))

  return {
    api,
    machine,
    id: machine.scope.id,
  }
}
