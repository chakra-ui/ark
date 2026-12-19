<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'

  export interface ColorPickerFormatSelectBaseProps extends PolymorphicProps<'select'>, RefAttribute {}
  export interface ColorPickerFormatSelectProps extends Assign<HTMLProps<'select'>, ColorPickerFormatSelectBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useColorPickerContext } from './use-color-picker-context.ts'

  let { ref = $bindable(null), ...props }: ColorPickerFormatSelectProps = $props()

  const formats = ['rgba', 'hsla', 'hsba', 'oklab', 'oklch']

  const colorPicker = useColorPickerContext()
  const mergedProps = $derived(mergeProps(colorPicker().getFormatSelectProps(), props))
</script>

<Ark as="select" bind:ref {...mergedProps} value={colorPicker().format}>
  {#if props.children}
    {@render props.children()}
  {:else}
    {#each formats as format}
      <option value={format}>{format}</option>
    {/each}
  {/if}
</Ark>
