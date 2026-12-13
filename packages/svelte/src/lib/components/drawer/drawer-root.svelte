<script module lang="ts">
  import type { Optional } from '$lib/types'
  import type { SnapPoint } from '@zag-js/drawer'
  import type { Snippet } from 'svelte'
  import type { UsePresenceProps } from '../presence/index.ts'
  import type { UseDrawerProps } from './use-drawer.svelte.ts'

  export interface DrawerRootBaseProps extends Optional<UseDrawerProps, 'id'>, UsePresenceProps {}
  export interface DrawerRootProps extends DrawerRootBaseProps {
    children?: Snippet
  }
</script>

<script lang="ts">
  import { PopupParentProvider } from '$lib/utils/popup-parent'
  import { PresenceProvider, usePresence } from '../presence/index.ts'
  import { splitPresenceProps } from '../presence/split-presence-props.svelte.ts'
  import { RenderStrategyPropsProvider, splitRenderStrategyProps } from '$lib/utils/render-strategy'
  import { DrawerProvider } from './use-drawer-context.ts'
  import { useDrawer } from './use-drawer.svelte.ts'

  let {
    open = $bindable(),
    triggerValue = $bindable<string | null>(),
    snapPoint = $bindable<SnapPoint | null>(),
    children,
    ...props
  }: DrawerRootProps = $props()

  const providedId = $props.id()

  const [presenceProps, localProps] = $derived(splitPresenceProps(props))
  const [renderStrategyProps] = $derived(splitRenderStrategyProps(presenceProps))

  const machineProps = $derived.by<UseDrawerProps>(() => {
    return {
      ...localProps,
      id: localProps.id ?? providedId,
      open,
      triggerValue,
      snapPoint,
      onOpenChange(details) {
        localProps.onOpenChange?.(details)
        if (open !== undefined) open = details.open
      },
      onTriggerValueChange(details) {
        localProps.onTriggerValueChange?.(details)
        if (triggerValue !== undefined) triggerValue = details.value
      },
      onSnapPointChange(details) {
        localProps.onSnapPointChange?.(details)
        if (snapPoint !== undefined) snapPoint = details.snapPoint
      },
    }
  })

  const drawer = useDrawer(() => machineProps)

  const presenceMachineProps = $derived.by<UsePresenceProps>(() => ({
    ...presenceProps,
    present: drawer().open,
  }))

  const presence = usePresence(() => presenceMachineProps)

  PopupParentProvider(() => localProps.id ?? providedId)

  DrawerProvider(drawer)
  RenderStrategyPropsProvider(() => renderStrategyProps)
  PresenceProvider(presence)
</script>

{@render children?.()}
