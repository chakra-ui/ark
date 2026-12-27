import type { RootState } from '@zag-js/color-picker'
import { mergeProps } from '@zag-js/solid'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { PopupParentProvider } from '../../utils/popup-parent.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.tsx'
import { type UseColorPickerProps, useColorPicker } from './use-color-picker.ts'
import { ColorPickerProvider } from './use-color-picker-context.ts'

export interface ColorPickerRootState extends RootState {}

export interface ColorPickerRootBaseProps
  extends UseColorPickerProps, UsePresenceProps, PolymorphicProps<'div', ColorPickerRootState> {}
export interface ColorPickerRootProps extends HTMLProps<'div'>, ColorPickerRootBaseProps {}

export const ColorPickerRoot = (props: ColorPickerRootProps) => {
  const [presenceProps, colorPickerProps] = splitPresenceProps(props)
  const [useColorPickerProps, localProps] = createSplitProps<UseColorPickerProps>()(colorPickerProps, [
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
    'modal',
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
  const api = useColorPicker(useColorPickerProps)
  const apiPresence = usePresence(mergeProps(presenceProps, () => ({ present: api().open })))
  const mergedProps = mergeProps(() => api().getRootProps(), localProps)

  return (
    <PopupParentProvider value={api().id}>
      <ColorPickerProvider value={api}>
        <PresenceProvider value={apiPresence}>
          <ark.div {...mergedProps} state={api().getRootState()} />
        </PresenceProvider>
      </ColorPickerProvider>
    </PopupParentProvider>
  )
}
