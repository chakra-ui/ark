import type { Meta } from '@storybook/vue3-vite'

import BasicExample from './examples/basic.vue'
import ControlledExample from './examples/controlled.vue'
import CreatableExample from './examples/creatable.vue'
import CustomObjectExample from './examples/custom-object.vue'
import DynamicExample from './examples/dynamic.vue'
import GroupingExample from './examples/grouping.vue'
import LinksExample from './examples/links.vue'
import MultipleExample from './examples/multiple.vue'
import MultipleChipsExample from './examples/multiple-chips.vue'
import ContextExample from './examples/context.vue'
import RehydrateValueExample from './examples/rehydrate-value.vue'
import RootProviderExample from './examples/root-provider.vue'
import SelectAllExample from './examples/select-all.vue'
import SelectWithSearchExample from './examples/select-with-search.vue'
import TextareaMentionExample from './examples/textarea-mention.vue'
import WithFieldExample from './examples/with-field.vue'
import HighlightMatchingTextExample from './examples/highlight-matching-text.vue'
import AutoHighlightExample from './examples/auto-highlight.vue'
import LimitResultsExample from './examples/limit-results.vue'
import VirtualizedExample from './examples/virtualized.vue'
import AsyncMultipleExample from './examples/async-multiple.vue'
import AsyncSearchExample from './examples/async-search.vue'

const meta: Meta = {
  title: 'Components / Combobox',
}

export default meta

export const Basic = {
  render: () => ({
    components: { Component: BasicExample },
    template: '<Component />',
  }),
}

export const Grouping = {
  render: () => ({
    components: { Component: GroupingExample },
    template: '<Component />',
  }),
}

export const Links = {
  render: () => ({
    components: { Component: LinksExample },
    template: '<Component />',
  }),
}

export const WithField = {
  render: () => ({
    components: { Component: WithFieldExample },
    template: '<Component />',
  }),
}

export const RootProvider = {
  render: () => ({
    components: { Component: RootProviderExample },
    template: '<Component />',
  }),
}

export const SelectAll = {
  render: () => ({
    components: { Component: SelectAllExample },
    template: '<Component />',
  }),
}

export const SelectWithSearch = {
  render: () => ({
    components: { Component: SelectWithSearchExample },
    template: '<Component />',
  }),
}

export const Controlled = {
  render: () => ({
    components: { Component: ControlledExample },
    template: '<Component />',
  }),
}

export const Creatable = {
  render: () => ({
    components: { Component: CreatableExample },
    template: '<Component />',
  }),
}

export const Dynamic = {
  render: () => ({
    components: { Component: DynamicExample },
    template: '<Component />',
  }),
}

export const Context = {
  render: () => ({
    components: { Component: ContextExample },
    template: '<Component />',
  }),
}

export const RehydrateValue = {
  render: () => ({
    components: { Component: RehydrateValueExample },
    template: '<Component />',
  }),
}

export const Multiple = {
  render: () => ({
    components: { Component: MultipleExample },
    template: '<Component />',
  }),
}

export const MultipleChips = {
  render: () => ({
    components: { Component: MultipleChipsExample },
    template: '<Component />',
  }),
}

export const HighlightMatchingText = {
  render: () => ({
    components: { Component: HighlightMatchingTextExample },
    template: '<Component />',
  }),
}

export const CustomObject = {
  render: () => ({
    components: { Component: CustomObjectExample },
    template: '<Component />',
  }),
}

export const AutoHighlight = {
  render: () => ({
    components: { Component: AutoHighlightExample },
    template: '<Component />',
  }),
}

export const LimitResults = {
  render: () => ({
    components: { Component: LimitResultsExample },
    template: '<Component />',
  }),
}

export const Virtualized = {
  render: () => ({
    components: { Component: VirtualizedExample },
    template: '<Component />',
  }),
}

export const AsyncMultiple = {
  render: () => ({
    components: { Component: AsyncMultipleExample },
    template: '<Component />',
  }),
}

export const AsyncSearch = {
  render: () => ({
    components: { Component: AsyncSearchExample },
    template: '<Component />',
  }),
}

export const TextareaMention = {
  render: () => ({
    components: { Component: TextareaMentionExample },
    template: '<Component />',
  }),
}
