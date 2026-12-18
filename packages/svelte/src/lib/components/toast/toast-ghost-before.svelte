<script lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types.js'
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.js'
  import { useToastContext } from './use-toast-context.js'

  export interface ToastGhostBeforeBaseProps extends PolymorphicProps<'div'>, RefAttribute {}

  export interface ToastGhostBeforeProps extends Assign<HTMLProps<'div'>, ToastGhostBeforeBaseProps> {}

  let { ref = $bindable(null), ...props }: ToastGhostBeforeProps = $props()

  const toast = useToastContext()
  const mergedProps = $derived(mergeProps(toast().getGhostBeforeProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
