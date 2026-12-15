<script module lang="ts">
  import type { Snippet } from 'svelte'
  import type { UsePresenceProps } from '../presence/index.ts'
  import type { UseDialogReturn } from './use-dialog.svelte.ts'

  interface RootProviderProps {
    value: UseDialogReturn
  }

  export interface DialogRootProviderBaseProps extends RootProviderProps, UsePresenceProps {}
  export interface DialogRootProviderProps extends DialogRootProviderBaseProps {
    children?: Snippet
  }
</script>

<script lang="ts">
  import { PopupParentProvider } from '$lib/utils/popup-parent'
  import { RenderStrategyPropsProvider, splitRenderStrategyProps } from '$lib/utils/render-strategy'
  import { PresenceProvider, usePresence } from '../presence/index.ts'
  import { splitPresenceProps } from '../presence/split-presence-props.svelte.ts'
  import { DialogProvider } from './use-dialog-context.ts'

  let { value, children, ...props }: DialogRootProviderProps = $props()

  const [presenceProps] = $derived(splitPresenceProps(props))
  const [renderStrategyProps] = $derived(splitRenderStrategyProps(presenceProps))

  const presenceMachineProps = $derived.by(() => ({
    ...presenceProps,
    present: value().open,
  }))

  const presence = usePresence(() => presenceMachineProps)

  PopupParentProvider(() => value().id)

  DialogProvider(() => value())
  RenderStrategyPropsProvider(() => renderStrategyProps)
  PresenceProvider(presence)
</script>

{@render children?.()}
