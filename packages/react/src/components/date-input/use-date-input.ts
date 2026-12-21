'use client'

import * as dateInput from '@zag-js/date-input'
import { normalizeProps, useMachine } from '@zag-js/react'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { Optional } from '../../types.ts'
import { useFieldContext } from '../field/index.ts'

export interface UseDateInputProps extends Optional<Omit<dateInput.Props, 'field'>, 'id'> {}
export type UseDateInputReturn = ReturnType<typeof useDateInput>

export const useDateInput = (props: UseDateInputProps = {}): dateInput.Api => {
  const id = useId()
  const { dir, locale } = useLocaleContext()
  const { getRootNode } = useEnvironmentContext()
  const field = useFieldContext()
  const context: dateInput.Props = { id, dir, locale, getRootNode, field, ...props }
  const service = useMachine(dateInput.machine, context)
  return dateInput.connect(service, normalizeProps)
}
