import type { Meta } from '@storybook/svelte'
import AnimationFrameExample from './examples/animation-frame.svelte'
import TimeoutExample from './examples/timeout.svelte'

const meta = {
  title: 'Utilities / Timers',
} as Meta

export default meta

export const AnimationFrame = {
  render: () => ({
    Component: AnimationFrameExample,
  }),
}

export const Timeout = {
  render: () => ({
    Component: TimeoutExample,
  }),
}
