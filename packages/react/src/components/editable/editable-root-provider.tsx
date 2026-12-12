'use client'

import type { ReactNode } from 'react'
import type { UseEditableReturn } from './use-editable.ts'
import { EditableProvider } from './use-editable-context.ts'

interface RootProviderProps {
  value: UseEditableReturn
}

export interface EditableRootProviderBaseProps extends RootProviderProps {}
export interface EditableRootProviderProps extends EditableRootProviderBaseProps {
  children?: ReactNode | undefined
}

export const EditableRootProvider = (props: EditableRootProviderProps) => {
  const { value: editable, children } = props

  return <EditableProvider value={editable}>{children}</EditableProvider>
}

EditableRootProvider.displayName = 'EditableRootProvider'
