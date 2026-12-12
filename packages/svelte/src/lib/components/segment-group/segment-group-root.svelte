<script module lang="ts">
  import type { Assign, HTMLProps, Optional, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { RootState, ValueChangeDetails } from '@zag-js/segmented-control'
  import type { UseSegmentGroupProps } from './use-segment-group.svelte.ts'

  export interface SegmentGroupRootEmits {
    valueChange: ValueChangeDetails
  }

  export interface SegmentGroupRootState extends RootState {}
  export interface SegmentGroupRootBaseProps
    extends Optional<UseSegmentGroupProps, 'id'>, PolymorphicProps<'div', SegmentGroupRootState>, RefAttribute {}
  export interface SegmentGroupRootProps extends Assign<HTMLProps<'div'>, SegmentGroupRootBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { splitSegmentGroupProps } from './split-segment-group-props.svelte.ts'
  import { useSegmentGroup } from './use-segment-group.svelte.ts'
  import { SegmentGroupProvider } from './use-segment-group-context.ts'

  let { ref = $bindable(null), value = $bindable(), ...props }: SegmentGroupRootProps = $props()
  const providedId = $props.id()

  const [segmentGroupProps, localProps] = $derived(splitSegmentGroupProps(props))

  const resolvedProps = $derived<UseSegmentGroupProps>({
    ...segmentGroupProps,
    id: segmentGroupProps.id ?? providedId,
    value,
    onValueChange(details) {
      segmentGroupProps.onValueChange?.(details)
      if (value !== undefined) value = details.value
    },
  })

  const segmentGroup = useSegmentGroup(() => resolvedProps)
  const mergedProps = $derived(mergeProps(segmentGroup().getRootProps(), localProps))

  SegmentGroupProvider(segmentGroup)
</script>

<Ark as="div" bind:ref {...mergedProps} state={segmentGroup().getRootState()} />
