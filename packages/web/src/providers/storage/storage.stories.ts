import { renderExample } from '../../../.storybook/render-example.js'
import type { Meta, StoryObj } from '@storybook/html-vite'
import { mount as LocalStorageExample } from './examples/local-storage.js'
import { mount as SessionStorageExample } from './examples/session-storage.js'

const meta: Meta = { title: 'Utilities / Storage' }
export default meta

export const LocalStorage: StoryObj = { name: 'Local Storage', render: renderExample(LocalStorageExample) }

export const SessionStorage: StoryObj = { name: 'Session Storage', render: renderExample(SessionStorageExample) }
