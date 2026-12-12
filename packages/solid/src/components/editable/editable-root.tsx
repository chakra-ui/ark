import type { JSX } from '@solidjs/web'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type UseEditableProps, useEditable } from './use-editable.ts'
import { EditableProvider } from './use-editable-context.ts'

export interface EditableRootBaseProps extends UseEditableProps {}
export interface EditableRootProps extends EditableRootBaseProps {
  children?: JSX.Element
}

export const EditableRoot = (props: EditableRootProps) => {
  const [useEditableProps, localProps] = createSplitProps<UseEditableProps>()(props, [
    'activationMode',
    'canEdit',
    'defaultEditingValue',
    'disabled',
    'editingValue',
    'finalFocusEl',
    'getValueText',
    'id',
    'ids',
    'onCancel',
    'onCommit',
    'onEditingValueChange',
    'onInteractOutside',
    'validate',
  ])

  const api = useEditable(useEditableProps)

  return <EditableProvider value={api}>{localProps.children}</EditableProvider>
}
