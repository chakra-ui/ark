'use client'
import type { Assign } from '@ark-ui/react'
import { Editable } from '@ark-ui/react/editable'
import { type EditableVariantProps, editable } from 'styled-system/recipes'
import type { HTMLStyledProps } from 'styled-system/types'
import { createStyleContext } from '~/lib/create-style-context'

const { withRootProvider, withContext } = createStyleContext(editable)

export type RootProviderProps = Assign<Editable.RootProviderProps, EditableVariantProps>
export const RootProvider = withRootProvider<RootProviderProps>(Editable.RootProvider)

export type RootProps = Assign<Editable.RootProps, EditableVariantProps>
export const Root = withRootProvider<RootProps>(Editable.Root)

export const Input = withContext<HTMLInputElement, Assign<HTMLStyledProps<'input'>, Editable.InputBaseProps>>(
  Editable.Input,
  'input',
)

export const Preview = withContext<HTMLSpanElement, Assign<HTMLStyledProps<'span'>, Editable.PreviewBaseProps>>(
  Editable.Preview,
  'preview',
)

export const Context = Editable.Context
