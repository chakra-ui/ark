import type { Meta } from '@storybook/svelte'
import AsyncSearchExample from './examples/async-search.svelte'
import AutoHighlightExample from './examples/auto-highlight.svelte'
import BasicExample from './examples/basic.svelte'
import CompletionModesExample from './examples/completion-modes.svelte'
import ContextExample from './examples/context.svelte'
import ControlledExample from './examples/controlled.svelte'
import GroupingExample from './examples/grouping.svelte'
import HighlightMatchingTextExample from './examples/highlight-matching-text.svelte'
import LimitResultsExample from './examples/limit-results.svelte'
import LinksExample from './examples/links.svelte'
import OpenOnClickExample from './examples/open-on-click.svelte'
import RecentSearchesExample from './examples/recent-searches.svelte'
import RootProviderExample from './examples/root-provider.svelte'
import SearchFormExample from './examples/search-form.svelte'
import VirtualizedExample from './examples/virtualized.svelte'
import WithFieldExample from './examples/with-field.svelte'

const meta: Meta = {
  title: 'Components / Autocomplete',
}

export default meta

export const AsyncSearch = {
  render: () => ({
    Component: AsyncSearchExample,
  }),
}

export const AutoHighlight = {
  render: () => ({
    Component: AutoHighlightExample,
  }),
}

export const Basic = {
  render: () => ({
    Component: BasicExample,
  }),
}

export const CompletionModes = {
  render: () => ({
    Component: CompletionModesExample,
  }),
}

export const Context = {
  render: () => ({
    Component: ContextExample,
  }),
}

export const Controlled = {
  render: () => ({
    Component: ControlledExample,
  }),
}

export const Grouping = {
  render: () => ({
    Component: GroupingExample,
  }),
}

export const HighlightMatchingText = {
  render: () => ({
    Component: HighlightMatchingTextExample,
  }),
}

export const LimitResults = {
  render: () => ({
    Component: LimitResultsExample,
  }),
}

export const Links = {
  render: () => ({
    Component: LinksExample,
  }),
}

export const OpenOnClick = {
  render: () => ({
    Component: OpenOnClickExample,
  }),
}

export const RecentSearches = {
  render: () => ({
    Component: RecentSearchesExample,
  }),
}

export const RootProvider = {
  render: () => ({
    Component: RootProviderExample,
  }),
}

export const SearchForm = {
  render: () => ({
    Component: SearchFormExample,
  }),
}

export const Virtualized = {
  render: () => ({
    Component: VirtualizedExample,
  }),
}

export const WithField = {
  render: () => ({
    Component: WithFieldExample,
  }),
}
