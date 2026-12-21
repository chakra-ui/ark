import type { Meta } from '@storybook/vue3-vite'

import BasicExample from './examples/basic.vue'
import ControlledExample from './examples/controlled.vue'
import DeselectableExample from './examples/deselectable.vue'
import DisabledTabExample from './examples/disabled-tab.vue'
import IndicatorExample from './examples/indicator.vue'
import LinksExample from './examples/links.vue'
import LazyMountExample from './examples/lazy-mount.vue'
import ManualActivationExample from './examples/manual-activation.vue'
import PreviewOnHoverExample from './examples/preview-on-hover.vue'
import RootProviderExample from './examples/root-provider.vue'
import VerticalExample from './examples/vertical.vue'
import AnimatedPanelsExample from './examples/animated-panels.vue'

const meta: Meta = {
  title: 'Components / Tabs',
}

export default meta

export const Basic = {
  render: () => ({
    components: { Component: BasicExample },
    template: '<Component />',
  }),
}

export const Controlled = {
  render: () => ({
    components: { Component: ControlledExample },
    template: '<Component />',
  }),
}

export const Deselectable = {
  render: () => ({
    components: { Component: DeselectableExample },
    template: '<Component />',
  }),
}

export const DisabledTab = {
  render: () => ({
    components: { Component: DisabledTabExample },
    template: '<Component />',
  }),
}

export const Indicator = {
  render: () => ({
    components: { Component: IndicatorExample },
    template: '<Component />',
  }),
}

export const LazyMount = {
  render: () => ({
    components: { Component: LazyMountExample },
    template: '<Component />',
  }),
}

export const Links = {
  render: () => ({
    components: { Component: LinksExample },
    template: '<Component />',
  }),
}

export const ManualActivation = {
  render: () => ({
    components: { Component: ManualActivationExample },
    template: '<Component />',
  }),
}

export const PreviewOnHover = {
  render: () => ({
    components: { Component: PreviewOnHoverExample },
    template: '<Component />',
  }),
}

export const RootProvider = {
  render: () => ({
    components: { Component: RootProviderExample },
    template: '<Component />',
  }),
}

export const Vertical = {
  render: () => ({
    components: { Component: VerticalExample },
    template: '<Component />',
  }),
}

export const AnimatedPanels = {
  render: () => ({
    components: { Component: AnimatedPanelsExample },
    template: '<Component />',
  }),
}
