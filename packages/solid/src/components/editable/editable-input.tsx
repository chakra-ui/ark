import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useFieldContext } from '../field/index.tsx'
import { useEditableContext } from './use-editable-context.ts'

export interface EditableInputBaseProps extends PolymorphicProps<'input'> {}
export interface EditableInputProps extends HTMLProps<'input'>, EditableInputBaseProps {}

export const EditableInput = (props: EditableInputProps) => {
  const api = useEditableContext()
  const field = useFieldContext()
  const mergedProps = mergeProps(
    () => ({
      'aria-describedby': field?.().ariaDescribedby,
      'aria-invalid': field?.().invalid ? ('true' as const) : undefined,
      'aria-required': field?.().required ? ('true' as const) : undefined,
    }),
    () => api().getInputProps(),
    props,
  )

  return <ark.input {...mergedProps} />
}
