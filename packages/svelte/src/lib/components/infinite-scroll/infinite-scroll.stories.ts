import type { Meta } from '@storybook/svelte'
import BasicExample from './examples/basic.svelte'
import LoadMoreExample from './examples/load-more.svelte'
import ReversedExample from './examples/reversed.svelte'
import RootProviderExample from './examples/root-provider.svelte'

const meta: Meta = {
  title: 'Components/Infinite Scroll',
}

export default meta

export const Basic = {
  render: () => ({
    Component: BasicExample,
  }),
}

export const LoadMore = {
  render: () => ({
    Component: LoadMoreExample,
  }),
}

export const Reversed = {
  render: () => ({
    Component: ReversedExample,
  }),
}

export const RootProvider = {
  render: () => ({
    Component: RootProviderExample,
  }),
}
