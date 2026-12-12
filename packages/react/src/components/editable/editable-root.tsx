'use client'

import type { ReactNode } from 'react'
import { type UseEditableProps, useEditable } from './use-editable.ts'
import { EditableProvider } from './use-editable-context.ts'

export interface EditableRootBaseProps extends UseEditableProps {}
export interface EditableRootProps extends EditableRootBaseProps {
  children?: ReactNode | undefined
}

export const EditableRoot = (props: EditableRootProps) => {
  const { children, ...useEditableProps } = props
  const editable = useEditable(useEditableProps)

  return <EditableProvider value={editable}>{children}</EditableProvider>
}

EditableRoot.displayName = 'EditableRoot'
