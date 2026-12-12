<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types.js'
  import type { VirtualItem } from '@zag-js/virtualizer'

  export interface ListVirtualizerItemBaseProps extends PolymorphicProps<'div'>, RefAttribute {
    /**
     * The virtual item to render.
     */
    item: VirtualItem
  }
  export interface ListVirtualizerItemProps extends Assign<HTMLProps<'div'>, ListVirtualizerItemBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.js'
  import { useListVirtualizerContext } from './use-list-virtualizer-context.ts'

  let { ref = $bindable(null), item, ...props }: ListVirtualizerItemProps = $props()

  const virtualizer = useListVirtualizerContext()
  const mergedProps = $derived(mergeProps(virtualizer().getItemProps(item), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
