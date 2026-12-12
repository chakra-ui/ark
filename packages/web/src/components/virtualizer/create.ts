import { normalizeProps } from '@zag-js/vanilla'
import {
  GridVirtualizer,
  type GridVirtualizerOptions,
  ListVirtualizer,
  type ListVirtualizerOptions,
  WindowVirtualizer,
  type WindowVirtualizerOptions,
} from '@zag-js/virtualizer'

import { type VirtualizerLifecycle, withLifecycle } from './lifecycle.js'

export interface CreateListVirtualizerOptions extends Omit<ListVirtualizerOptions, 'normalizeProps'> {}
export type CreateListVirtualizerReturn = ListVirtualizer & VirtualizerLifecycle

export function createListVirtualizer(options: CreateListVirtualizerOptions): CreateListVirtualizerReturn {
  return withLifecycle(new ListVirtualizer({ ...options, normalizeProps }))
}

export interface CreateGridVirtualizerOptions extends Omit<GridVirtualizerOptions, 'normalizeProps'> {}
export type CreateGridVirtualizerReturn = GridVirtualizer & VirtualizerLifecycle

export function createGridVirtualizer(options: CreateGridVirtualizerOptions): CreateGridVirtualizerReturn {
  return withLifecycle(new GridVirtualizer({ ...options, normalizeProps }))
}

export interface CreateWindowVirtualizerOptions extends Omit<WindowVirtualizerOptions, 'normalizeProps'> {}
export type CreateWindowVirtualizerReturn = WindowVirtualizer & VirtualizerLifecycle

export function createWindowVirtualizer(options: CreateWindowVirtualizerOptions): CreateWindowVirtualizerReturn {
  return withLifecycle(new WindowVirtualizer({ ...options, normalizeProps }))
}
