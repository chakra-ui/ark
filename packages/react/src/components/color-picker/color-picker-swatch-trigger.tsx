'use client'

import type { SwatchTriggerProps, SwatchTriggerState } from '@zag-js/color-picker'
import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useColorPickerContext } from './use-color-picker-context.ts'

export interface ColorPickerSwatchTriggerState extends SwatchTriggerState {}

export interface ColorPickerSwatchTriggerBaseProps
  extends SwatchTriggerProps, PolymorphicProps<ColorPickerSwatchTriggerState> {}
export interface ColorPickerSwatchTriggerProps extends Assign<HTMLProps<'button'>, ColorPickerSwatchTriggerBaseProps> {}

const splitSwatchTriggerProps = createSplitProps<SwatchTriggerProps>()

export const ColorPickerSwatchTrigger = forwardRef<HTMLButtonElement, ColorPickerSwatchTriggerProps>((props, ref) => {
  const [triggerProps, localProps] = splitSwatchTriggerProps(props, ['value', 'label', 'disabled'])
  const colorPicker = useColorPickerContext()
  const mergedProps = mergeProps(colorPicker.getSwatchTriggerProps(triggerProps), localProps)

  return <ark.button {...mergedProps} ref={ref} state={colorPicker.getSwatchTriggerState(triggerProps)} />
})

ColorPickerSwatchTrigger.displayName = 'ColorPickerSwatchTrigger'
