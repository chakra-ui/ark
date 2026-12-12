import { mergeProps } from '@zag-js/solid'
import { For, Show } from 'solid-js'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useComboboxContext } from './use-combobox-context.ts'

export interface ComboboxHiddenInputBaseProps extends PolymorphicProps<'input'> {}
export interface ComboboxHiddenInputProps extends HTMLProps<'input'>, ComboboxHiddenInputBaseProps {}

export const ComboboxHiddenInput = (props: ComboboxHiddenInputProps) => {
  const combobox = useComboboxContext()
  const mergedProps = mergeProps(() => combobox().getHiddenInputProps(), props)

  return (
    <>
      <ark.input {...mergedProps} />
      <Show when={combobox().multiple}>
        <For each={combobox().value}>
          {(value) => {
            const valueProps = mergeProps(() => combobox().getHiddenInputProps({ value }), props)
            return <ark.input {...valueProps} />
          }}
        </For>
      </Show>
    </>
  )
}
