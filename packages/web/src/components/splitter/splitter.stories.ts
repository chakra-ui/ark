import { renderExample } from '../../../.storybook/render-example.js'
import type { Meta, StoryObj } from '@storybook/html-vite'
import { mount as BasicExample } from './examples/basic.js'
import { mount as CollapsibleExample } from './examples/collapsible.js'
import { mount as DynamicCollapsibleExample } from './examples/dynamic-collapsible.js'
import { mount as MultiplePanelsExample } from './examples/multiple-panels.js'
import { mount as NestedExample } from './examples/nested.js'
import { mount as ResizeIndicatorExample } from './examples/resize-indicator.js'
import { mount as VerticalExample } from './examples/vertical.js'
import { mount as PersistLayoutExample } from './examples/persist-layout.js'
import { mount as PixelSizesExample } from './examples/pixel-sizes.js'

const meta: Meta = { title: 'Components / Splitter' }
export default meta

export const Basic: StoryObj = { name: 'Basic', render: renderExample(BasicExample) }

export const Collapsible: StoryObj = { name: 'Collapsible', render: renderExample(CollapsibleExample) }

export const DynamicCollapsible: StoryObj = {
  name: 'Dynamic Collapsible',
  render: renderExample(DynamicCollapsibleExample),
}

export const MultiplePanels: StoryObj = { name: 'Multiple Panels', render: renderExample(MultiplePanelsExample) }

export const Nested: StoryObj = { name: 'Nested', render: renderExample(NestedExample) }

export const ResizeIndicator: StoryObj = { name: 'Resize Indicator', render: renderExample(ResizeIndicatorExample) }

export const Vertical: StoryObj = { name: 'Vertical', render: renderExample(VerticalExample) }

export const PersistLayout: StoryObj = { name: 'Persist Layout', render: renderExample(PersistLayoutExample) }

export const PixelSizes: StoryObj = { name: 'Pixel Sizes', render: renderExample(PixelSizesExample) }
