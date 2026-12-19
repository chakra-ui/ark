import type { Meta } from '@storybook/vue3-vite'

import BasicExample from './examples/basic.vue'
import LoadMoreExample from './examples/load-more.vue'
import ReversedExample from './examples/reversed.vue'
import RootProviderExample from './examples/root-provider.vue'

const meta: Meta = {
  title: 'Components / Infinite Scroll',
}

export default meta

export const Basic = {
  render: () => ({
    components: { Component: BasicExample },
    template: '<Component />',
  }),
}

export const LoadMore = {
  render: () => ({
    components: { Component: LoadMoreExample },
    template: '<Component />',
  }),
}

export const Reversed = {
  render: () => ({
    components: { Component: ReversedExample },
    template: '<Component />',
  }),
}

export const RootProvider = {
  render: () => ({
    components: { Component: RootProviderExample },
    template: '<Component />',
  }),
}
