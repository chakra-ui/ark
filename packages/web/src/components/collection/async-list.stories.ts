import { renderExample } from '../../../.storybook/render-example.js'
import type { Meta, StoryObj } from '@storybook/html-vite'
import { mount as DependenciesExample } from './examples/async-list/dependencies.js'
import { mount as FilterExample } from './examples/async-list/filter.js'
import { mount as InfiniteLoadingExample } from './examples/async-list/infinite-loading.js'
import { mount as ReloadExample } from './examples/async-list/reload.js'
import { mount as SortClientSideExample } from './examples/async-list/sort-client-side.js'
import { mount as SortServerSideExample } from './examples/async-list/sort-server-side.js'

const meta: Meta = { title: 'Utilities / Async List' }
export default meta

export const Dependencies: StoryObj = { name: 'Dependencies', render: renderExample(DependenciesExample) }

export const Filter: StoryObj = { name: 'Filter', render: renderExample(FilterExample) }

export const InfiniteLoading: StoryObj = { name: 'Infinite Loading', render: renderExample(InfiniteLoadingExample) }

export const Reload: StoryObj = { name: 'Reload', render: renderExample(ReloadExample) }

export const SortClientSide: StoryObj = { name: 'Sort Client Side', render: renderExample(SortClientSideExample) }

export const SortServerSide: StoryObj = { name: 'Sort Server Side', render: renderExample(SortServerSideExample) }
