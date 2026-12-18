<script lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types.js'
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.js'
  import { useToastContext } from './use-toast-context.js'

  export interface ToastGhostAfterBaseProps extends PolymorphicProps<'div'>, RefAttribute {}

  export interface ToastGhostAfterProps extends Assign<HTMLProps<'div'>, ToastGhostAfterBaseProps> {}

  let { ref = $bindable(null), ...props }: ToastGhostAfterProps = $props()

  const toast = useToastContext()
  const mergedProps = $derived(mergeProps(toast().getGhostAfterProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
