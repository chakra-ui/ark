import { renderExample } from '../../../.storybook/render-example.js'
import type { Meta, StoryObj } from '@storybook/html-vite'
import { mount as AsyncSearchExample } from './examples/async-search.js'
import { mount as AutoHighlightExample } from './examples/auto-highlight.js'
import { mount as BasicExample } from './examples/basic.js'
import { mount as CompletionModesExample } from './examples/completion-modes.js'
import { mount as ControlledExample } from './examples/controlled.js'
import { mount as GroupingExample } from './examples/grouping.js'
import { mount as HighlightMatchingTextExample } from './examples/highlight-matching-text.js'
import { mount as LimitResultsExample } from './examples/limit-results.js'
import { mount as LinksExample } from './examples/links.js'
import { mount as OpenOnClickExample } from './examples/open-on-click.js'
import { mount as RecentSearchesExample } from './examples/recent-searches.js'
import { mount as SearchFormExample } from './examples/search-form.js'
import { mount as VirtualizedExample } from './examples/virtualized.js'
import { mount as WithFieldExample } from './examples/with-field.js'

const meta: Meta = { title: 'Components / Autocomplete' }
export default meta

export const AsyncSearch: StoryObj = { name: 'Async Search', render: renderExample(AsyncSearchExample) }

export const AutoHighlight: StoryObj = { name: 'Auto Highlight', render: renderExample(AutoHighlightExample) }

export const Basic: StoryObj = { name: 'Basic', render: renderExample(BasicExample) }

export const CompletionModes: StoryObj = { name: 'Completion Modes', render: renderExample(CompletionModesExample) }

export const Controlled: StoryObj = { name: 'Controlled', render: renderExample(ControlledExample) }

export const Grouping: StoryObj = { name: 'Grouping', render: renderExample(GroupingExample) }

export const HighlightMatchingText: StoryObj = {
  name: 'Highlight Matching Text',
  render: renderExample(HighlightMatchingTextExample),
}

export const LimitResults: StoryObj = { name: 'Limit Results', render: renderExample(LimitResultsExample) }

export const Links: StoryObj = { name: 'Links', render: renderExample(LinksExample) }

export const OpenOnClick: StoryObj = { name: 'Open On Click', render: renderExample(OpenOnClickExample) }

export const RecentSearches: StoryObj = { name: 'Recent Searches', render: renderExample(RecentSearchesExample) }

export const SearchForm: StoryObj = { name: 'Search Form', render: renderExample(SearchFormExample) }

export const Virtualized: StoryObj = { name: 'Virtualized', render: renderExample(VirtualizedExample) }

export const WithField: StoryObj = { name: 'With Field', render: renderExample(WithFieldExample) }
