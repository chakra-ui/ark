'use client'
import type { Assign } from '@ark-ui/react'
import { type CascadeSelectNode, CascadeSelect } from '@ark-ui/react/cascade-select'
import { cascadeSelect } from 'styled-system/recipes'
import type { ComponentProps, HTMLStyledProps } from 'styled-system/types'
import { createStyleContext } from '~/lib/create-style-context'

const { withProvider, withContext } = createStyleContext(cascadeSelect)

export type RootProviderProps = ComponentProps<typeof RootProvider>
export const RootProvider = withProvider<
  HTMLDivElement,
  Assign<HTMLStyledProps<'div'>, CascadeSelect.RootProviderBaseProps<CascadeSelectNode>>
>(CascadeSelect.RootProvider, 'root')

export type RootProps = ComponentProps<typeof Root>
export const Root = withProvider<
  HTMLDivElement,
  Assign<HTMLStyledProps<'div'>, CascadeSelect.RootBaseProps<CascadeSelectNode>>
>(CascadeSelect.Root, 'root')

export const Label = withContext<HTMLLabelElement, Assign<HTMLStyledProps<'label'>, CascadeSelect.LabelBaseProps>>(
  CascadeSelect.Label,
  'label',
)

export const Control = withContext<HTMLDivElement, Assign<HTMLStyledProps<'div'>, CascadeSelect.ControlBaseProps>>(
  CascadeSelect.Control,
  'control',
)

export const Trigger = withContext<
  HTMLButtonElement,
  Assign<HTMLStyledProps<'button'>, CascadeSelect.TriggerBaseProps>
>(CascadeSelect.Trigger, 'trigger')

export const Indicator = withContext<
  HTMLSpanElement,
  Assign<HTMLStyledProps<'span'>, CascadeSelect.IndicatorBaseProps>
>(CascadeSelect.Indicator, 'indicator')

export const ValueText = withContext<
  HTMLSpanElement,
  Assign<HTMLStyledProps<'span'>, CascadeSelect.ValueTextBaseProps>
>(CascadeSelect.ValueText, 'valueText')

export const ClearTrigger = withContext<
  HTMLButtonElement,
  Assign<HTMLStyledProps<'button'>, CascadeSelect.ClearTriggerBaseProps>
>(CascadeSelect.ClearTrigger, 'clearTrigger')

export const Positioner = withContext<
  HTMLDivElement,
  Assign<HTMLStyledProps<'div'>, CascadeSelect.PositionerBaseProps>
>(CascadeSelect.Positioner, 'positioner')

export const Content = withContext<HTMLDivElement, Assign<HTMLStyledProps<'div'>, CascadeSelect.ContentBaseProps>>(
  CascadeSelect.Content,
  'content',
)

export const List = withContext<HTMLDivElement, Assign<HTMLStyledProps<'div'>, CascadeSelect.ListBaseProps>>(
  CascadeSelect.List,
  'list',
)

export const Item = withContext<HTMLDivElement, Assign<HTMLStyledProps<'div'>, CascadeSelect.ItemBaseProps>>(
  CascadeSelect.Item,
  'item',
)

export const ItemText = withContext<HTMLSpanElement, Assign<HTMLStyledProps<'span'>, CascadeSelect.ItemTextBaseProps>>(
  CascadeSelect.ItemText,
  'itemText',
)

export const ItemIndicator = withContext<
  HTMLDivElement,
  Assign<HTMLStyledProps<'div'>, CascadeSelect.ItemIndicatorBaseProps>
>(CascadeSelect.ItemIndicator, 'itemIndicator')

export const HiddenInput = CascadeSelect.HiddenInput
export const Context = CascadeSelect.Context
