import type { Meta, StoryObj } from '@storybook/html-vite'
import { renderExample } from '../../../.storybook/render-example.js'
import { mount as BasicExample } from './examples/list-selection/basic.js'
import { mount as MultipleExample } from './examples/list-selection/multiple.js'
import { mount as RangeExample } from './examples/list-selection/range.js'

const meta: Meta = { title: 'Utilities / List Selection' }
export default meta

export const Basic: StoryObj = { name: 'Basic', render: renderExample(BasicExample) }

export const Multiple: StoryObj = { name: 'Multiple', render: renderExample(MultipleExample) }

export const Range: StoryObj = { name: 'Range', render: renderExample(RangeExample) }
