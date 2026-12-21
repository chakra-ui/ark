import type { Meta } from '@storybook/vue3-vite'

import BasicExample from './examples/basic.vue'
import ControlledExample from './examples/controlled.vue'
import KeepSelectionExample from './examples/keep-selection.vue'
import MultipleExample from './examples/multiple.vue'
import RootProviderExample from './examples/root-provider.vue'
import WithTooltipExample from './examples/with-tooltip.vue'

const meta: Meta = {
  title: 'Components / Toggle Group',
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

export const KeepSelection = {
  render: () => ({
    components: { Component: KeepSelectionExample },
    template: '<Component />',
  }),
}

export const Multiple = {
  render: () => ({
    components: { Component: MultipleExample },
    template: '<Component />',
  }),
}

export const RootProvider = {
  render: () => ({
    components: { Component: RootProviderExample },
    template: '<Component />',
  }),
}

export const WithTooltip = {
  render: () => ({
    components: { Component: WithTooltipExample },
    template: '<Component />',
  }),
}
