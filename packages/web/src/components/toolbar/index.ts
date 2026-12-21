import './root.js'
import './parts.js'
import type { Api, Props } from '@zag-js/toolbar'
import type { RootElement } from '../../utils/define.js'
import type { ToolbarGroup, ToolbarInput, ToolbarItem, ToolbarLink, ToolbarSeparator } from './parts.js'

export type { Api as ToolbarApi } from '@zag-js/toolbar'
export interface ToolbarElement extends RootElement<Api, Props>, Pick<Props, 'ids'> {}

declare global {
  interface HTMLElementTagNameMap {
    'ark-toolbar': ToolbarElement
    'ark-toolbar-group': InstanceType<typeof ToolbarGroup>
    'ark-toolbar-separator': InstanceType<typeof ToolbarSeparator>
    'ark-toolbar-item': InstanceType<typeof ToolbarItem>
    'ark-toolbar-link': InstanceType<typeof ToolbarLink>
    'ark-toolbar-input': InstanceType<typeof ToolbarInput>
  }
}
