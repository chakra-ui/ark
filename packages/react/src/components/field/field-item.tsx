'use client'

import type { ItemProps } from '@zag-js/field'
import { type PropsWithChildren, useMemo, useState } from 'react'
import { useEnvironmentContext } from '../../providers/index.ts'
import { useSafeLayoutEffect } from '../../utils/use-safe-layout-effect.ts'
import type { UseFieldContext } from './use-field-context.ts'
import { FieldProvider, useFieldContext } from './use-field-context.ts'

export interface FieldItemBaseProps {
  value: string
}

export interface FieldItemProps extends PropsWithChildren<FieldItemBaseProps> {}

export const FieldItem = (props: FieldItemProps) => {
  const { value, children } = props
  const parentField = useFieldContext()
  const { getRootNode } = useEnvironmentContext()
  const [hasLabel, setHasLabel] = useState(false)

  const itemField = useMemo<UseFieldContext>(() => {
    if (!parentField) {
      throw new Error('Field.Item must be used within Field.Root')
    }

    const control = parentField.getItemControlId(value)
    const label = `${control}:label`
    const item = (props?: ItemProps) => ({ item: value, ...props })

    return {
      ...parentField,
      ids: { ...parentField.ids, control, label },
      labelId: hasLabel ? label : parentField.labelId,
      getLabelProps: (props) => ({ ...parentField.getLabelProps(item(props)), id: label }),
      getControlProps: (props) => parentField.getControlProps(item(props)),
      getInputProps: (props) => parentField.getInputProps(item(props)),
      getTextareaProps: (props) => parentField.getTextareaProps(item(props)),
      getSelectProps: (props) => parentField.getSelectProps(item(props)),
    }
  }, [parentField, value, hasLabel])

  useSafeLayoutEffect(() => {
    setHasLabel(!!(getRootNode() as Document).getElementById(itemField.ids.label))
  })

  return <FieldProvider value={itemField}>{children}</FieldProvider>
}

FieldItem.displayName = 'FieldItem'
