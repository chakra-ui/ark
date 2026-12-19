import type { Meta } from '@storybook/vue3-vite'

import BasicExample from './examples/basic.vue'
import ChoiceCardsExample from './examples/choice-cards.vue'
import ControlledExample from './examples/controlled.vue'
import DisabledExample from './examples/disabled.vue'
import InitialValueExample from './examples/initial-value.vue'
import OrientationExample from './examples/orientation.vue'
import ReadOnlyExample from './examples/read-only.vue'
import RootProviderExample from './examples/root-provider.vue'
import WithFieldsetExample from './examples/with-fieldset.vue'
import WithFormExample from './examples/with-form.vue'

const meta: Meta = {
  title: 'Components / Radio Group',
}

export default meta

export const Basic = {
  render: () => ({
    components: { Component: BasicExample },
    template: '<Component />',
  }),
}

export const ChoiceCards = {
  render: () => ({
    components: { Component: ChoiceCardsExample },
    template: '<Component />',
  }),
}

export const Controlled = {
  render: () => ({
    components: { Component: ControlledExample },
    template: '<Component />',
  }),
}

export const Disabled = {
  render: () => ({
    components: { Component: DisabledExample },
    template: '<Component />',
  }),
}

export const InitialValue = {
  render: () => ({
    components: { Component: InitialValueExample },
    template: '<Component />',
  }),
}

export const Orientation = {
  render: () => ({
    components: { Component: OrientationExample },
    template: '<Component />',
  }),
}

export const ReadOnly = {
  render: () => ({
    components: { Component: ReadOnlyExample },
    template: '<Component />',
  }),
}

export const RootProvider = {
  render: () => ({
    components: { Component: RootProviderExample },
    template: '<Component />',
  }),
}

export const WithFieldset = {
  render: () => ({
    components: { Component: WithFieldsetExample },
    template: '<Component />',
  }),
}

export const WithForm = {
  render: () => ({
    components: { Component: WithFormExample },
    template: '<Component />',
  }),
}
