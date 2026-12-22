import type { Meta } from '@storybook/svelte'
import BasicExample from './examples/basic.svelte'
import FontSizeExample from './examples/font-size.svelte'
import GroupsExample from './examples/groups.svelte'
import VerticalExample from './examples/vertical.svelte'
import WithMenuExample from './examples/with-menu.svelte'
import WithToggleGroupExample from './examples/with-toggle-group.svelte'
import WithSegmentGroupExample from './examples/with-segment-group.svelte'

const meta: Meta = {
  title: 'Components / Toolbar',
}

export default meta

export const Basic = {
  render: () => ({
    Component: BasicExample,
  }),
}

export const FontSize = {
  render: () => ({
    Component: FontSizeExample,
  }),
}

export const Groups = {
  render: () => ({
    Component: GroupsExample,
  }),
}

export const Vertical = {
  render: () => ({
    Component: VerticalExample,
  }),
}

export const WithMenu = {
  render: () => ({
    Component: WithMenuExample,
  }),
}

export const WithToggleGroup = {
  render: () => ({
    Component: WithToggleGroupExample,
  }),
}

export const WithSegmentGroup = {
  render: () => ({
    Component: WithSegmentGroupExample,
  }),
}
