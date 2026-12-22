import { renderExample } from '../../../.storybook/render-example.js'
import type { Meta, StoryObj } from '@storybook/html-vite'
import { mount as BasicExample } from './examples/basic.js'
import { mount as ConditionalExample } from './examples/conditional.js'
import { mount as ControlledExample } from './examples/controlled.js'
import { mount as DisabledExample } from './examples/disabled.js'
import { mount as FormExample } from './examples/form.js'

const meta: Meta = { title: 'Components / Segment Group' }
export default meta

export const Basic: StoryObj = { name: 'Basic', render: renderExample(BasicExample) }

export const Controlled: StoryObj = { name: 'Controlled', render: renderExample(ControlledExample) }

export const Disabled: StoryObj = { name: 'Disabled', render: renderExample(DisabledExample) }

export const Form: StoryObj = { name: 'Form', render: renderExample(FormExample) }

export const Conditional: StoryObj = { name: 'Conditional', render: renderExample(ConditionalExample) }
