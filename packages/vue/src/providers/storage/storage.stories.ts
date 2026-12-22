import type { Meta } from '@storybook/vue3-vite'

import LocalStorageExample from './examples/local-storage.vue'
import SessionStorageExample from './examples/session-storage.vue'

const meta: Meta = {
  title: 'Utilities / Storage',
}

export default meta

export const LocalStorage = {
  render: () => ({
    components: { Component: LocalStorageExample },
    template: '<Component />',
  }),
}

export const SessionStorage = {
  render: () => ({
    components: { Component: SessionStorageExample },
    template: '<Component />',
  }),
}
