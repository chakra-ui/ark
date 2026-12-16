<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types.js'
  import type { VirtualItem } from '@zag-js/virtualizer'

  export interface WindowVirtualizerItemBaseProps extends PolymorphicProps<'div'>, RefAttribute {
    /**
     * The virtual item to render.
     */
    item: VirtualItem
  }
  export interface WindowVirtualizerItemProps extends Assign<HTMLProps<'div'>, WindowVirtualizerItemBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.js'
  import { useWindowVirtualizerContext } from './use-window-virtualizer-context.ts'

  let { ref = $bindable(null), item, ...props }: WindowVirtualizerItemProps = $props()

  const virtualizer = useWindowVirtualizerContext()
  const mergedProps = $derived(mergeProps(virtualizer().getItemProps(item), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
