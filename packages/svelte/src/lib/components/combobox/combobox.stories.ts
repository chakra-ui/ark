import type { Meta } from '@storybook/svelte'
import BasicExample from './examples/basic.svelte'
import ControlledExample from './examples/controlled.svelte'
import CreatableExample from './examples/creatable.svelte'
import CustomObjectExample from './examples/custom-object.svelte'
import DynamicExample from './examples/dynamic.svelte'
import GroupingExample from './examples/grouping.svelte'
import LinksExample from './examples/links.svelte'
import MultipleExample from './examples/multiple.svelte'
import RehydrateValueExample from './examples/rehydrate-value.svelte'
import ContextExample from './examples/context.svelte'
import RootProviderExample from './examples/root-provider.svelte'
import TextareaMentionExample from './examples/textarea-mention.svelte'
import WithFieldExample from './examples/with-field.svelte'
import HighlightMatchingTextExample from './examples/highlight-matching-text.svelte'
import AutoHighlightExample from './examples/auto-highlight.svelte'
import LimitResultsExample from './examples/limit-results.svelte'
import VirtualizedExample from './examples/virtualized.svelte'
import AsyncMultipleExample from './examples/async-multiple.svelte'
import AsyncSearchExample from './examples/async-search.svelte'
import MultipleChipsExample from './examples/multiple-chips.svelte'
import SelectAllExample from './examples/select-all.svelte'
import SelectWithSearchExample from './examples/select-with-search.svelte'

const meta: Meta = {
  title: 'Components / Combobox',
}

export default meta

export const Basic = {
  render: () => ({
    Component: BasicExample,
  }),
}

export const Controlled = {
  render: () => ({
    Component: ControlledExample,
  }),
}

export const Creatable = {
  render: () => ({
    Component: CreatableExample,
  }),
}

export const Dynamic = {
  render: () => ({
    Component: DynamicExample,
  }),
}

export const Context = {
  render: () => ({
    Component: ContextExample,
  }),
}

export const Grouping = {
  render: () => ({
    Component: GroupingExample,
  }),
}

export const Links = {
  render: () => ({
    Component: LinksExample,
  }),
}

export const RootProvider = {
  render: () => ({
    Component: RootProviderExample,
  }),
}

export const RehydrateValue = {
  render: () => ({
    Component: RehydrateValueExample,
  }),
}

export const WithField = {
  render: () => ({
    Component: WithFieldExample,
  }),
}

export const Multiple = {
  render: () => ({
    Component: MultipleExample,
  }),
}

export const MultipleChips = {
  render: () => ({
    Component: MultipleChipsExample,
  }),
}

export const HighlightMatchingText = {
  render: () => ({
    Component: HighlightMatchingTextExample,
  }),
}

export const CustomObject = {
  render: () => ({
    Component: CustomObjectExample,
  }),
}

export const AutoHighlight = {
  render: () => ({
    Component: AutoHighlightExample,
  }),
}

export const LimitResults = {
  render: () => ({
    Component: LimitResultsExample,
  }),
}

export const Virtualized = {
  render: () => ({
    Component: VirtualizedExample,
  }),
}

export const AsyncMultiple = {
  render: () => ({
    Component: AsyncMultipleExample,
  }),
}

export const AsyncSearch = {
  render: () => ({
    Component: AsyncSearchExample,
  }),
}

export const TextareaMention = {
  render: () => ({
    Component: TextareaMentionExample,
  }),
}

export const SelectAll = {
  render: () => ({
    Component: SelectAllExample,
  }),
}

export const SelectWithSearch = {
  render: () => ({
    Component: SelectWithSearchExample,
  }),
}
