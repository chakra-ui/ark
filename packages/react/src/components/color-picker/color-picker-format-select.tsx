'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useColorPickerContext } from './use-color-picker-context.ts'

export interface ColorPickerFormatSelectBaseProps extends PolymorphicProps {}
export interface ColorPickerFormatSelectProps extends HTMLProps<'select'>, ColorPickerFormatSelectBaseProps {}

const formats = ['rgba', 'hsla', 'hsba', 'oklab', 'oklch']

export const ColorPickerFormatSelect = forwardRef<HTMLSelectElement, ColorPickerFormatSelectProps>((props, ref) => {
  const { children, ...localProps } = props
  const colorPicker = useColorPickerContext()
  const mergedProps = mergeProps(colorPicker.getFormatSelectProps(), localProps)

  return (
    <ark.select {...mergedProps} ref={ref}>
      {children ??
        formats.map((format) => (
          <ark.option key={format} value={format}>
            {format}
          </ark.option>
        ))}
    </ark.select>
  )
})

ColorPickerFormatSelect.displayName = 'ColorPickerFormatSelect'
