import type { Meta } from '@storybook/svelte'
import LocalStorageExample from './examples/local-storage.svelte'
import SessionStorageExample from './examples/session-storage.svelte'

const meta = {
  title: 'Utilities / Storage',
} as Meta

export default meta

export const LocalStorage = {
  render: () => ({
    Component: LocalStorageExample,
  }),
}

export const SessionStorage = {
  render: () => ({
    Component: SessionStorageExample,
  }),
}
