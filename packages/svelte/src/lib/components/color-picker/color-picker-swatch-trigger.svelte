<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { SwatchTriggerProps, SwatchTriggerState } from '@zag-js/color-picker'

  export interface ColorPickerSwatchTriggerState extends SwatchTriggerState {}
  export interface ColorPickerSwatchTriggerBaseProps
    extends SwatchTriggerProps, PolymorphicProps<'button', ColorPickerSwatchTriggerState>, RefAttribute {}
  export interface ColorPickerSwatchTriggerProps extends Assign<
    HTMLProps<'button'>,
    ColorPickerSwatchTriggerBaseProps
  > {}
</script>

<script lang="ts">
  import { createSplitProps } from '$lib/utils/create-split-props'
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useColorPickerContext } from './use-color-picker-context.ts'

  let { ref = $bindable(null), ...props }: ColorPickerSwatchTriggerProps = $props()

  const [swatchTriggerProps, localProps] = $derived(
    createSplitProps<SwatchTriggerProps>()(props, ['value', 'label', 'disabled']),
  )

  const colorPicker = useColorPickerContext()
  const mergedProps = $derived(mergeProps(colorPicker().getSwatchTriggerProps(swatchTriggerProps), localProps))
</script>

<Ark as="button" bind:ref {...mergedProps} state={colorPicker().getSwatchTriggerState(swatchTriggerProps)} />
