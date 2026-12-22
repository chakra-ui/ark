import type { Meta } from '@storybook/vue3-vite'

import BasicExample from './examples/basic.vue'
import CollapsibleExample from './examples/collapsible.vue'
import ContextExample from './examples/context.vue'
import MultiplePanelsExample from './examples/multiple-panels.vue'
import NestedExample from './examples/nested.vue'
import ResizeIndicatorExample from './examples/resize-indicator.vue'
import RootProviderExample from './examples/root-provider.vue'
import VerticalExample from './examples/vertical.vue'
import DynamicCollapsibleExample from './examples/dynamic-collapsible.vue'
import PersistLayoutExample from './examples/persist-layout.vue'
import PixelSizesExample from './examples/pixel-sizes.vue'

const meta: Meta = {
  title: 'Components / Splitter',
}

export default meta

export const Basic = {
  render: () => ({
    components: { Component: BasicExample },
    template: '<Component />',
  }),
}

export const Vertical = {
  render: () => ({
    components: { Component: VerticalExample },
    template: '<Component />',
  }),
}

export const MultiplePanels = {
  render: () => ({
    components: { Component: MultiplePanelsExample },
    template: '<Component />',
  }),
}

export const Collapsible = {
  render: () => ({
    components: { Component: CollapsibleExample },
    template: '<Component />',
  }),
}

export const Context = {
  render: () => ({
    components: { Component: ContextExample },
    template: '<Component />',
  }),
}

export const Nested = {
  render: () => ({
    components: { Component: NestedExample },
    template: '<Component />',
  }),
}

export const ResizeIndicator = {
  render: () => ({
    components: { Component: ResizeIndicatorExample },
    template: '<Component />',
  }),
}

export const RootProvider = {
  render: () => ({
    components: { Component: RootProviderExample },
    template: '<Component />',
  }),
}

export const DynamicCollapsible = {
  render: () => ({
    components: { Component: DynamicCollapsibleExample },
    template: '<Component />',
  }),
}

export const PersistLayout = {
  render: () => ({
    components: { Component: PersistLayoutExample },
    template: '<Component />',
  }),
}

export const PixelSizes = {
  render: () => ({
    components: { Component: PixelSizesExample },
    template: '<Component />',
  }),
}
