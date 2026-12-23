<script module lang="ts">
  import type { TriggerState } from '@zag-js/cascade-select'
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface CascadeSelectTriggerState extends TriggerState {}
  export interface CascadeSelectTriggerBaseProps
    extends PolymorphicProps<'button', CascadeSelectTriggerState>, RefAttribute {}
  export interface CascadeSelectTriggerProps extends Assign<HTMLProps<'button'>, CascadeSelectTriggerBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '$lib/components/factory'
  import { useFieldContext } from '../field/index.ts'
  import { useCascadeSelectContext } from './use-cascade-select-context.ts'

  let { ref = $bindable(null), ...props }: CascadeSelectTriggerProps = $props()
  const cascadeSelect = useCascadeSelectContext()
  const field = useFieldContext()
  const mergedProps = $derived(mergeProps(cascadeSelect().getTriggerProps(), props))
</script>

<Ark
  as="button"
  bind:ref
  aria-describedby={field?.()?.ariaDescribedby}
  {...mergedProps}
  state={cascadeSelect().getTriggerState()}
/>
