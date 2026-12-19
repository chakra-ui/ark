import { mergeProps } from '@zag-js/solid'
import { For, Show } from 'solid-js'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useColorPickerContext } from './use-color-picker-context.ts'

export interface ColorPickerFormatSelectBaseProps extends PolymorphicProps<'select'> {}
export interface ColorPickerFormatSelectProps extends HTMLProps<'select'>, ColorPickerFormatSelectBaseProps {}

const formats = ['rgba', 'hsla', 'hsba', 'oklab', 'oklch']

export const ColorPickerFormatSelect = (props: ColorPickerFormatSelectProps) => {
  const api = useColorPickerContext()
  const mergedProps = mergeProps(() => api().getFormatSelectProps(), props)

  return (
    <ark.select {...mergedProps}>
      <Show
        when={props.children}
        fallback={
          <For each={formats} keyed={false}>
            {(format) => <ark.option value={format()}>{format()}</ark.option>}
          </For>
        }
      >
        {props.children}
      </Show>
    </ark.select>
  )
}
