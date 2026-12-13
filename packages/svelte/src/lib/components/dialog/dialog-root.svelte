<script module lang="ts">
  import type { Optional } from '$lib/types'
  import type { Snippet } from 'svelte'
  import type { UsePresenceProps } from '../presence/index.ts'
  import type { UseDialogProps } from './use-dialog.svelte.ts'

  export interface DialogRootBaseProps extends Optional<UseDialogProps, 'id'>, UsePresenceProps {}
  export interface DialogRootProps extends DialogRootBaseProps {
    children?: Snippet
  }
</script>

<script lang="ts">
  import { PopupParentProvider } from '$lib/utils/popup-parent'
  import { PresenceProvider, usePresence } from '../presence/index.ts'
  import { splitPresenceProps } from '../presence/split-presence-props.svelte.ts'
  import { RenderStrategyPropsProvider, splitRenderStrategyProps } from '$lib/utils/render-strategy'
  import { DialogProvider } from './use-dialog-context.ts'
  import { useDialog } from './use-dialog.svelte.ts'

  let { open = $bindable(), triggerValue = $bindable<string | null>(), children, ...props }: DialogRootProps = $props()

  const providedId = $props.id()

  const [presenceProps, localProps] = $derived(splitPresenceProps(props))
  const [renderStrategyProps] = $derived(splitRenderStrategyProps(presenceProps))

  const machineProps = $derived.by<UseDialogProps>(() => {
    return {
      ...localProps,
      id: localProps.id ?? providedId,
      open,
      triggerValue,
      onOpenChange(details) {
        localProps.onOpenChange?.(details)
        if (open !== undefined) open = details.open
      },
      onTriggerValueChange(details) {
        localProps.onTriggerValueChange?.(details)
        if (triggerValue !== undefined) triggerValue = details.value
      },
    }
  })

  const dialog = useDialog(() => machineProps)

  const presenceMachineProps = $derived.by<UsePresenceProps>(() => ({
    ...presenceProps,
    present: dialog().open,
  }))

  const presence = usePresence(() => presenceMachineProps)

  PopupParentProvider(() => localProps.id ?? providedId)

  DialogProvider(dialog)
  RenderStrategyPropsProvider(() => renderStrategyProps)
  PresenceProvider(presence)
</script>

{@render children?.()}
