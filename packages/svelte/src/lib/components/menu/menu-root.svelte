<script module lang="ts">
  import type { Optional } from '$lib/types'
  import { onMount, type Snippet } from 'svelte'
  import type { UsePresenceProps } from '../presence/index.ts'
  import type { UseMenuProps } from './use-menu.svelte.ts'

  export interface MenuRootBaseProps extends Optional<UseMenuProps, 'id'>, UsePresenceProps {
    children?: Snippet
  }
  export interface MenuRootProps extends MenuRootBaseProps {}
</script>

<script lang="ts">
  import { PopupParentProvider } from '$lib/utils/popup-parent'
  import { createSplitProps } from '$lib/utils/create-split-props'
  import { PresenceProvider, splitPresenceProps, usePresence } from '../presence/index.ts'
  import { MenuProvider, useMenuContext } from './use-menu-context.ts'
  import { MenuMachineProvider, useMenuMachineContext } from './use-menu-machine-context.ts'
  import { MenuTriggerItemProvider } from './use-menu-trigger-item-context.ts'
  import { useMenu } from './use-menu.svelte.ts'

  let {
    open = $bindable<boolean>(),
    highlightedValue = $bindable<string | null>(),
    triggerValue = $bindable<string | null>(),
    ...props
  }: MenuRootProps = $props()
  const providedId = $props.id()

  const [presenceProps, menuProps] = $derived(splitPresenceProps(props))
  const [useMenuProps, localProps] = $derived(
    createSplitProps<Optional<UseMenuProps, 'id'>>()(menuProps, [
      'anchorPoint',
      'aria-label',
      'autoHighlight',
      'closeOnSelect',
      'collection',
      'defaultHighlightedValue',
      'defaultOpen',
      'defaultTriggerValue',
      'dismissable',
      'finalFocusEl',
      'highlightedValue',
      'highlightOnHover',
      'id',
      'ids',
      'initialFocusEl',
      'loopFocus',
      'modal',
      'navigate',
      'onHighlightChange',
      'onOpenChange',
      'onSelect',
      'onTriggerValueChange',
      'open',
      'pageSize',
      'persistentElements',
      'popupType',
      'positioning',
      'scrollToIndexFn',
      'triggerValue',
      'typeahead',
      'virtualFocus',
    ]),
  )

  const parentApi = useMenuContext()
  const parentMachine = useMenuMachineContext()

  const resolvedProps = $derived<UseMenuProps>({
    ...useMenuProps,
    id: useMenuProps.id ?? providedId,
    open,
    highlightedValue,
    triggerValue,
    onOpenChange(details) {
      useMenuProps.onOpenChange?.(details)
      if (open !== undefined) open = details.open
    },
    onHighlightChange(details) {
      useMenuProps.onHighlightChange?.(details)
      if (highlightedValue !== undefined) highlightedValue = details.highlightedValue
    },
    onTriggerValueChange(details) {
      useMenuProps.onTriggerValueChange?.(details)
      if (triggerValue !== undefined) triggerValue = details.value
    },
  })

  const menu = useMenu(() => resolvedProps)
  const api = $derived(menu().api)
  const service = $derived(menu().service)

  const presence = usePresence(() => ({
    present: api.open,
    ...presenceProps,
  }))

  // Connect parent-child relationship for nested menus
  onMount(() => {
    const _parentService = parentMachine?.()
    const _parentApi = parentApi?.()

    if (!_parentService || !_parentApi) return

    _parentApi.setChild(service)
    api.setParent(_parentService)
  })

  const triggerItemContext = $derived(parentApi?.().getTriggerItemProps(api))

  PopupParentProvider(() => menu().id)

  MenuTriggerItemProvider(() => triggerItemContext)
  MenuMachineProvider(() => service)
  MenuProvider(() => api)
  PresenceProvider(presence)
</script>

{@render localProps.children?.()}
