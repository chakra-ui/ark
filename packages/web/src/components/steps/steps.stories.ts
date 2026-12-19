import { renderExample } from '../../../.storybook/render-example.js'
import type { Meta, StoryObj } from '@storybook/html-vite'
import { mount as BasicExample } from './examples/basic.js'
import { mount as ControlledExample } from './examples/controlled.js'
import { mount as VerticalExample } from './examples/vertical.js'
import { mount as ValidationExample } from './examples/validation.js'
import { mount as LockedStepsExample } from './examples/locked-steps.js'
import { mount as ConditionalStepsExample } from './examples/conditional-steps.js'

const meta: Meta = { title: 'Components / Steps' }
export default meta

export const Basic: StoryObj = { name: 'Basic', render: renderExample(BasicExample) }

export const Controlled: StoryObj = { name: 'Controlled', render: renderExample(ControlledExample) }

export const Vertical: StoryObj = { name: 'Vertical', render: renderExample(VerticalExample) }

export const Validation: StoryObj = { name: 'Validation', render: renderExample(ValidationExample) }

export const LockedSteps: StoryObj = { name: 'Locked Steps', render: renderExample(LockedStepsExample) }

export const ConditionalSteps: StoryObj = { name: 'Conditional Steps', render: renderExample(ConditionalStepsExample) }
