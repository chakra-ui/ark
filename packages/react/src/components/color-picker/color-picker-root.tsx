'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef, useId } from 'react'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { PopupParentProvider } from '../../utils/popup-parent.ts'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.ts'
import { type UseColorPickerProps, useColorPicker } from './use-color-picker.ts'
import { ColorPickerProvider } from './use-color-picker-context.ts'
import type { RootState } from '@zag-js/color-picker'

export interface ColorPickerRootState extends RootState {}

export interface ColorPickerRootBaseProps
  extends UseColorPickerProps, UsePresenceProps, PolymorphicProps<ColorPickerRootState> {}
export interface ColorPickerRootProps extends Assign<HTMLProps<'div'>, ColorPickerRootBaseProps> {}

const splitRootProps = createSplitProps<UseColorPickerProps>()

export const ColorPickerRoot = forwardRef<HTMLDivElement, ColorPickerRootProps>((props, ref) => {
  const [presenceProps, colorPickerProps] = splitPresenceProps(props)
  const [useColorPickerProps, localProps] = splitRootProps(colorPickerProps, [
    'closeOnSelect',
    'defaultOpen',
    'defaultValue',
    'defaultFormat',
    'disabled',
    'dismissable',
    'finalFocusEl',
    'format',
    'gamut',
    'id',
    'ids',
    'initialFocusEl',
    'invalid',
    'locale',
    'name',
    'onFormatChange',
    'onOpenChange',
    'onValueChange',
    'onValueChangeEnd',
    'open',
    'persistentElements',
    'positioning',
    'readOnly',
    'required',
    'inline',
    'translations',
    'value',
  ])
  const id = useId()
  const colorPicker = useColorPicker({ ...useColorPickerProps, id: useColorPickerProps.id ?? id })
  const presence = usePresence(mergeProps({ present: colorPicker.open }, presenceProps))
  const mergedProps = mergeProps(colorPicker.getRootProps(), localProps)

  return (
    <PopupParentProvider value={useColorPickerProps.id ?? id}>
      <ColorPickerProvider value={colorPicker}>
        <PresenceProvider value={presence}>
          <ark.div {...mergedProps} ref={ref} state={colorPicker.getRootState()} />
        </PresenceProvider>
      </ColorPickerProvider>
    </PopupParentProvider>
  )
})

ColorPickerRoot.displayName = 'ColorPickerRoot'
