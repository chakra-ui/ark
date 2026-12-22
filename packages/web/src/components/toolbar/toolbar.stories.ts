import { renderExample } from '../../../.storybook/render-example.js'
import type { Meta, StoryObj } from '@storybook/html-vite'
import { mount as BasicExample } from './examples/basic.js'
import { mount as FontSizeExample } from './examples/font-size.js'
import { mount as GroupsExample } from './examples/groups.js'
import { mount as VerticalExample } from './examples/vertical.js'
import { mount as WithMenuExample } from './examples/with-menu.js'
import { mount as WithToggleGroupExample } from './examples/with-toggle-group.js'
import { mount as WithSegmentGroupExample } from './examples/with-segment-group.js'

const meta: Meta = { title: 'Components / Toolbar' }
export default meta

export const Basic: StoryObj = { name: 'Basic', render: renderExample(BasicExample) }

export const FontSize: StoryObj = { name: 'Font Size', render: renderExample(FontSizeExample) }

export const Groups: StoryObj = { name: 'Groups', render: renderExample(GroupsExample) }

export const Vertical: StoryObj = { name: 'Vertical', render: renderExample(VerticalExample) }

export const WithMenu: StoryObj = { name: 'With Menu', render: renderExample(WithMenuExample) }

export const WithToggleGroup: StoryObj = { name: 'With Toggle Group', render: renderExample(WithToggleGroupExample) }
export const WithSegmentGroup: StoryObj = { name: 'With Segment Group', render: renderExample(WithSegmentGroupExample) }
