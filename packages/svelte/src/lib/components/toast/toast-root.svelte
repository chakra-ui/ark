<script lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types.js'
  import { mergeProps } from '@zag-js/svelte'
  import type { RootState } from '@zag-js/toast'
  import { Ark } from '../factory/index.js'
  import ToastGhostAfter from './toast-ghost-after.svelte'
  import ToastGhostBefore from './toast-ghost-before.svelte'
  import { useToastContext } from './use-toast-context.js'

  export interface ToastRootState extends RootState {}

  export interface ToastRootBaseProps extends PolymorphicProps<'div', ToastRootState>, RefAttribute {}
  export interface ToastRootProps extends Assign<HTMLProps<'div'>, ToastRootBaseProps> {}

  let { ref = $bindable(null), ...props }: ToastRootProps = $props()

  const toast = useToastContext()
  const mergedProps = $derived(mergeProps(toast().getRootProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} state={toast().getRootState()}>
  <ToastGhostBefore />
  {@render props.children?.()}
  <ToastGhostAfter />
</Ark>
