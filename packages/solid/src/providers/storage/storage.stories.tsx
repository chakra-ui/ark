import type { Meta } from 'storybook-solidjs-vite'

const meta: Meta = {
  title: 'Utilities / Storage',
}

export default meta

export { LocalStorage } from './examples/local-storage.tsx'
export { SessionStorage } from './examples/session-storage.tsx'
