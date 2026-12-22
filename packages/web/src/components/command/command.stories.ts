import { renderExample } from '../../../.storybook/render-example.js'
import type { Meta, StoryObj } from '@storybook/html-vite'
import { mount as AsyncExample } from './examples/async.js'
import { mount as BasicExample } from './examples/basic.js'
import { mount as DialogExample } from './examples/dialog.js'
import { mount as EmptyStateExample } from './examples/empty-state.js'
import { mount as FromJsonExample } from './examples/from-json.js'
import { mount as GroupsExample } from './examples/groups.js'
import { mount as HighlightMatchesExample } from './examples/highlight-matches.js'
import { mount as KeywordsExample } from './examples/keywords.js'
import { mount as LiveShortcutsExample } from './examples/live-shortcuts.js'
import { mount as PagesExample } from './examples/pages.js'
import { mount as WithDialogExample } from './examples/with-dialog.js'

const meta: Meta = { title: 'Components / Command' }
export default meta

export const Async: StoryObj = { name: 'Async', render: renderExample(AsyncExample) }

export const Basic: StoryObj = { name: 'Basic', render: renderExample(BasicExample) }

export const Dialog: StoryObj = { name: 'Dialog', render: renderExample(DialogExample) }

export const EmptyState: StoryObj = { name: 'Empty State', render: renderExample(EmptyStateExample) }

export const FromJson: StoryObj = { name: 'From Json', render: renderExample(FromJsonExample) }

export const Groups: StoryObj = { name: 'Groups', render: renderExample(GroupsExample) }

export const HighlightMatches: StoryObj = { name: 'Highlight Matches', render: renderExample(HighlightMatchesExample) }

export const Keywords: StoryObj = { name: 'Keywords', render: renderExample(KeywordsExample) }

export const LiveShortcuts: StoryObj = { name: 'Live Shortcuts', render: renderExample(LiveShortcutsExample) }

export const Pages: StoryObj = { name: 'Pages', render: renderExample(PagesExample) }

export const WithDialog: StoryObj = { name: 'With Dialog', render: renderExample(WithDialogExample) }
