<script module lang="ts">
  import type { RootState } from '@zag-js/slider'
  import type { Assign, HTMLProps, Optional, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { UseSliderProps } from './use-slider.svelte.ts'

  export interface SliderRootState extends RootState {}
  export interface SliderRootBaseProps
    extends Optional<UseSliderProps, 'id'>, PolymorphicProps<'div', SliderRootState>, RefAttribute {}
  export interface SliderRootProps extends Assign<HTMLProps<'div'>, SliderRootBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { createSplitProps } from '../../utils/create-split-props.ts'
  import { Ark } from '../factory/index.ts'
  import { SliderProvider } from './use-slider-context.ts'
  import { useSlider } from './use-slider.svelte.ts'

  let { ref = $bindable(null), value = $bindable(), ...props }: SliderRootProps = $props()
  const providedId = $props.id()

  const [useSliderProps, localProps] = $derived(
    createSplitProps<Optional<UseSliderProps, 'id'>>()(props, [
      'id',
      'ids',
      'scale',
      'value',
      'min',
      'max',
      'largeStep',
      'step',
      'orientation',
      'disabled',
      'readOnly',
      'defaultValue',
      'origin',
      'minStepsBetweenThumbs',
      'name',
      'form',
      'invalid',
      'onValueChange',
      'onValueChangeEnd',
      'onFocusChange',
      'getAriaValueText',
      'thumbAlignment',
      'thumbCollisionBehavior',
      'thumbSize',
      'getAriaLabelledBy',
      'getAriaLabel',
    ]),
  )

  const resolvedProps = $derived<UseSliderProps>({
    ...useSliderProps,
    id: useSliderProps.id ?? providedId,
    value,
    onValueChange(details) {
      useSliderProps.onValueChange?.(details)
      if (value !== undefined) value = details.value
    },
  })

  const slider = useSlider(() => resolvedProps)
  const mergedProps = $derived(mergeProps(slider().getRootProps(), localProps))

  SliderProvider(slider)
</script>

<Ark as="div" bind:ref {...mergedProps} state={slider().getRootState()} />
