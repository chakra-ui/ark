import type { RootState } from '@zag-js/slider'
import { mergeProps } from '@zag-js/solid'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { type UseSliderProps, useSlider } from './use-slider.ts'
import { SliderProvider } from './use-slider-context.ts'

export interface SliderRootState extends RootState {}

export interface SliderRootBaseProps extends UseSliderProps, PolymorphicProps<'div', SliderRootState> {}
export interface SliderRootProps extends Assign<HTMLProps<'div'>, SliderRootBaseProps> {}

export const SliderRoot = (props: SliderRootProps) => {
  const [useSliderProps, localProps] = createSplitProps<UseSliderProps>()(props, [
    'getAriaLabel',
    'getAriaLabelledBy',
    'defaultValue',
    'disabled',
    'form',
    'getAriaValueText',
    'id',
    'ids',
    'invalid',
    'largeStep',
    'max',
    'min',
    'minStepsBetweenThumbs',
    'name',
    'onFocusChange',
    'onValueChange',
    'onValueChangeEnd',
    'orientation',
    'origin',
    'readOnly',
    'scale',
    'step',
    'thumbAlignment',
    'thumbCollisionBehavior',
    'thumbSize',
    'value',
  ])
  const api = useSlider(useSliderProps)
  const mergedProps = mergeProps(() => api().getRootProps(), localProps)

  return (
    <SliderProvider value={api}>
      <ark.div {...mergedProps} state={api().getRootState()} />
    </SliderProvider>
  )
}
