import { renderExample } from '../../../.storybook/render-example.js'
import type { Meta, StoryObj } from '@storybook/html-vite'
import { mount as BasicExample } from './examples/basic.js'
import { mount as ControlledExample } from './examples/controlled.js'
import { mount as CustomizedExample } from './examples/customized.js'
import { mount as DataSlicingExample } from './examples/data-slicing.js'
import { mount as LinkExample } from './examples/link.js'
import { mount as PageRangeExample } from './examples/page-range.js'
import { mount as PageSizeControlExample } from './examples/page-size-control.js'
import { mount as UrlStateExample } from './examples/url-state.js'
import { mount as WithEdgesExample } from './examples/with-edges.js'

const meta: Meta = { title: 'Components / Pagination' }
export default meta

export const Basic: StoryObj = { name: 'Basic', render: renderExample(BasicExample) }

export const Controlled: StoryObj = { name: 'Controlled', render: renderExample(ControlledExample) }

export const Customized: StoryObj = { name: 'Customized', render: renderExample(CustomizedExample) }

export const DataSlicing: StoryObj = { name: 'Data Slicing', render: renderExample(DataSlicingExample) }

export const Link: StoryObj = { name: 'Link', render: renderExample(LinkExample) }

export const PageRange: StoryObj = { name: 'Page Range', render: renderExample(PageRangeExample) }

export const PageSizeControl: StoryObj = { name: 'Page Size Control', render: renderExample(PageSizeControlExample) }

export const UrlState: StoryObj = { name: 'URL State', render: renderExample(UrlStateExample) }

export const WithEdges: StoryObj = { name: 'With Edges', render: renderExample(WithEdgesExample) }
