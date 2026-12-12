import type { JSX } from '@solidjs/web'
import type { UseEditableReturn } from './use-editable.ts'
import { EditableProvider } from './use-editable-context.ts'

interface RootProviderProps {
  value: UseEditableReturn
}

export interface EditableRootProviderBaseProps extends RootProviderProps {}
export interface EditableRootProviderProps extends EditableRootProviderBaseProps {
  children?: JSX.Element
}

export const EditableRootProvider = (props: EditableRootProviderProps) => (
  <EditableProvider value={props.value}>{props.children}</EditableProvider>
)
