import { renderExample } from '../../../.storybook/render-example.js'
import type { Meta, StoryObj } from '@storybook/html-vite'
import { mount as BasicExample } from './examples/basic.js'
import { mount as ChoiceCardsExample } from './examples/choice-cards.js'
import { mount as ControlledExample } from './examples/controlled.js'
import { mount as DisabledExample } from './examples/disabled.js'
import { mount as InitialValueExample } from './examples/initial-value.js'
import { mount as OrientationExample } from './examples/orientation.js'
import { mount as ReadOnlyExample } from './examples/read-only.js'
import { mount as WithFieldsetExample } from './examples/with-fieldset.js'
import { mount as WithFormExample } from './examples/with-form.js'

const meta: Meta = { title: 'Components / Radio Group' }
export default meta

export const Basic: StoryObj = { name: 'Basic', render: renderExample(BasicExample) }

export const ChoiceCards: StoryObj = { name: 'Choice Cards', render: renderExample(ChoiceCardsExample) }

export const Controlled: StoryObj = { name: 'Controlled', render: renderExample(ControlledExample) }

export const Disabled: StoryObj = { name: 'Disabled', render: renderExample(DisabledExample) }

export const InitialValue: StoryObj = { name: 'Initial Value', render: renderExample(InitialValueExample) }

export const Orientation: StoryObj = { name: 'Orientation', render: renderExample(OrientationExample) }

export const ReadOnly: StoryObj = { name: 'Read Only', render: renderExample(ReadOnlyExample) }

export const WithFieldset: StoryObj = { name: 'With Fieldset', render: renderExample(WithFieldsetExample) }

export const WithForm: StoryObj = { name: 'With Form', render: renderExample(WithFormExample) }
