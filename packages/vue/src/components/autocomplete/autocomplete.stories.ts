import type { Meta } from '@storybook/vue3-vite'

import AsyncSearchExample from './examples/async-search.vue'
import AutoHighlightExample from './examples/auto-highlight.vue'
import BasicExample from './examples/basic.vue'
import CompletionModesExample from './examples/completion-modes.vue'
import ContextExample from './examples/context.vue'
import ControlledExample from './examples/controlled.vue'
import GroupingExample from './examples/grouping.vue'
import HighlightMatchingTextExample from './examples/highlight-matching-text.vue'
import LimitResultsExample from './examples/limit-results.vue'
import LinksExample from './examples/links.vue'
import OpenOnClickExample from './examples/open-on-click.vue'
import RecentSearchesExample from './examples/recent-searches.vue'
import RootProviderExample from './examples/root-provider.vue'
import SearchFormExample from './examples/search-form.vue'
import VirtualizedExample from './examples/virtualized.vue'
import WithFieldExample from './examples/with-field.vue'

const meta: Meta = {
  title: 'Components / Autocomplete',
}

export default meta

export const AsyncSearch = {
  render: () => ({
    components: { Component: AsyncSearchExample },
    template: '<Component />',
  }),
}

export const AutoHighlight = {
  render: () => ({
    components: { Component: AutoHighlightExample },
    template: '<Component />',
  }),
}

export const Basic = {
  render: () => ({
    components: { Component: BasicExample },
    template: '<Component />',
  }),
}

export const CompletionModes = {
  render: () => ({
    components: { Component: CompletionModesExample },
    template: '<Component />',
  }),
}

export const Context = {
  render: () => ({
    components: { Component: ContextExample },
    template: '<Component />',
  }),
}

export const Controlled = {
  render: () => ({
    components: { Component: ControlledExample },
    template: '<Component />',
  }),
}

export const Grouping = {
  render: () => ({
    components: { Component: GroupingExample },
    template: '<Component />',
  }),
}

export const HighlightMatchingText = {
  render: () => ({
    components: { Component: HighlightMatchingTextExample },
    template: '<Component />',
  }),
}

export const LimitResults = {
  render: () => ({
    components: { Component: LimitResultsExample },
    template: '<Component />',
  }),
}

export const Links = {
  render: () => ({
    components: { Component: LinksExample },
    template: '<Component />',
  }),
}

export const OpenOnClick = {
  render: () => ({
    components: { Component: OpenOnClickExample },
    template: '<Component />',
  }),
}

export const RecentSearches = {
  render: () => ({
    components: { Component: RecentSearchesExample },
    template: '<Component />',
  }),
}

export const RootProvider = {
  render: () => ({
    components: { Component: RootProviderExample },
    template: '<Component />',
  }),
}

export const SearchForm = {
  render: () => ({
    components: { Component: SearchFormExample },
    template: '<Component />',
  }),
}

export const Virtualized = {
  render: () => ({
    components: { Component: VirtualizedExample },
    template: '<Component />',
  }),
}

export const WithField = {
  render: () => ({
    components: { Component: WithFieldExample },
    template: '<Component />',
  }),
}
