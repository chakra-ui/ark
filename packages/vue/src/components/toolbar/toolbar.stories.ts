import type { Meta } from '@storybook/vue3-vite'

import BasicExample from './examples/basic.vue'
import FontSizeExample from './examples/font-size.vue'
import GroupsExample from './examples/groups.vue'
import VerticalExample from './examples/vertical.vue'
import WithMenuExample from './examples/with-menu.vue'
import WithToggleGroupExample from './examples/with-toggle-group.vue'
import WithSegmentGroupExample from './examples/with-segment-group.vue'

const meta: Meta = {
  title: 'Components / Toolbar',
}

export default meta

export const Basic = {
  render: () => ({
    components: { Component: BasicExample },
    template: '<Component />',
  }),
}

export const FontSize = {
  render: () => ({
    components: { Component: FontSizeExample },
    template: '<Component />',
  }),
}

export const Groups = {
  render: () => ({
    components: { Component: GroupsExample },
    template: '<Component />',
  }),
}

export const Vertical = {
  render: () => ({
    components: { Component: VerticalExample },
    template: '<Component />',
  }),
}

export const WithMenu = {
  render: () => ({
    components: { Component: WithMenuExample },
    template: '<Component />',
  }),
}

export const WithToggleGroup = {
  render: () => ({
    components: { Component: WithToggleGroupExample },
    template: '<Component />',
  }),
}

export const WithSegmentGroup = {
  render: () => ({
    components: { Component: WithSegmentGroupExample },
    template: '<Component />',
  }),
}
