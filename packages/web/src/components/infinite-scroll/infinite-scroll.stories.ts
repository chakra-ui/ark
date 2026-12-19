import { renderExample } from '../../../.storybook/render-example.js'
import type { Meta, StoryObj } from '@storybook/html-vite'
import { mount as BasicExample } from './examples/basic.js'
import { mount as LoadMoreExample } from './examples/load-more.js'
import { mount as ReversedExample } from './examples/reversed.js'

const meta: Meta = { title: 'Components / Infinite Scroll' }
export default meta

export const Basic: StoryObj = { name: 'Basic', render: renderExample(BasicExample) }

export const LoadMore: StoryObj = { name: 'Load More', render: renderExample(LoadMoreExample) }

export const Reversed: StoryObj = { name: 'Reversed', render: renderExample(ReversedExample) }
