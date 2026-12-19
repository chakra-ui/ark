import { renderExample } from '../../../.storybook/render-example.js'
import type { Meta, StoryObj } from '@storybook/html-vite'
import { mount as BasicExample } from './examples/basic.js'
import { mount as ViewportExample } from './examples/viewport.js'
import { mount as VerticalExample } from './examples/vertical.js'
import { mount as ControlledExample } from './examples/controlled.js'
import { mount as CurrentLinkExample } from './examples/current-link.js'
import { mount as IndicatorExample } from './examples/indicator.js'
import { mount as NestedExample } from './examples/nested.js'

const meta: Meta = { title: 'Components / Navigation Menu' }
export default meta

export const Basic: StoryObj = { name: 'Basic', render: renderExample(BasicExample) }

export const Viewport: StoryObj = { name: 'Viewport', render: renderExample(ViewportExample) }

export const Vertical: StoryObj = { name: 'Vertical', render: renderExample(VerticalExample) }

export const Controlled: StoryObj = { name: 'Controlled', render: renderExample(ControlledExample) }

export const CurrentLink: StoryObj = { name: 'Current Link', render: renderExample(CurrentLinkExample) }

export const Indicator: StoryObj = { name: 'Indicator', render: renderExample(IndicatorExample) }

export const Nested: StoryObj = { name: 'Nested', render: renderExample(NestedExample) }
