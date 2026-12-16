<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface SegmentGroupHiddenInputBaseProps extends PolymorphicProps<'input'>, RefAttribute {}
  export interface SegmentGroupHiddenInputProps extends Assign<HTMLProps<'input'>, SegmentGroupHiddenInputBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useSegmentGroupContext } from './use-segment-group-context.ts'

  let { ref = $bindable(null), ...props }: SegmentGroupHiddenInputProps = $props()
  const segmentGroup = useSegmentGroupContext()

  const mergedProps = $derived(mergeProps(segmentGroup().getHiddenInputProps(), props))
</script>

<Ark as="input" bind:ref {...mergedProps} />
