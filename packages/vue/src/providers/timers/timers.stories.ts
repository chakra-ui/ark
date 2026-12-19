import type { Meta } from '@storybook/vue3-vite'

import AnimationFrameExample from './examples/animation-frame.vue'
import TimeoutExample from './examples/timeout.vue'

const meta: Meta = {
  title: 'Utilities / Timers',
}

export default meta

export const AnimationFrame = {
  render: () => ({
    components: { Component: AnimationFrameExample },
    template: '<Component />',
  }),
}

export const Timeout = {
  render: () => ({
    components: { Component: TimeoutExample },
    template: '<Component />',
  }),
}
