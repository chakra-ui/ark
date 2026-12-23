<script module lang="ts">
  import type { ContentState } from '@zag-js/cascade-select'
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface CascadeSelectContentState extends ContentState {}
  export interface CascadeSelectContentBaseProps
    extends PolymorphicProps<'div', CascadeSelectContentState>, RefAttribute {}
  export interface CascadeSelectContentProps extends Assign<HTMLProps<'div'>, CascadeSelectContentBaseProps> {}
</script>

<script lang="ts">
  import { Ark } from '$lib/components/factory'
  import { mergeProps } from '@zag-js/svelte'
  import { usePresenceContext } from '../presence/index.ts'
  import { useCascadeSelectContext } from './use-cascade-select-context.ts'

  let { ref = $bindable(null), ...props }: CascadeSelectContentProps = $props()
  const cascadeSelect = useCascadeSelectContext()
  const presence = usePresenceContext()
  const mergedProps = $derived(mergeProps(cascadeSelect().getContentProps(), presence().getPresenceProps(), props))

  function setNode(node: Element | null) {
    presence().setNode(node)
  }
</script>

{#if !presence().unmounted}
  <Ark as="div" bind:ref {...mergedProps} {@attach setNode} state={cascadeSelect().getContentState()} />
{/if}
