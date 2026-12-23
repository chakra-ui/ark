'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useFieldContext } from '../field/use-field-context.ts'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'
import type { TriggerState } from '@zag-js/cascade-select'

export interface CascadeSelectTriggerState extends TriggerState {}

export interface CascadeSelectTriggerBaseProps extends PolymorphicProps<CascadeSelectTriggerState> {}
export interface CascadeSelectTriggerProps extends HTMLProps<'button'>, CascadeSelectTriggerBaseProps {}

export const CascadeSelectTrigger = forwardRef<HTMLButtonElement, CascadeSelectTriggerProps>((props, ref) => {
  const cascadeSelect = useCascadeSelectContext()
  const mergedProps = mergeProps(cascadeSelect.getTriggerProps(), props)
  const field = useFieldContext()

  return (
    <ark.button
      aria-describedby={field?.ariaDescribedby}
      {...mergedProps}
      ref={ref}
      state={cascadeSelect.getTriggerState()}
    />
  )
})

CascadeSelectTrigger.displayName = 'CascadeSelectTrigger'
