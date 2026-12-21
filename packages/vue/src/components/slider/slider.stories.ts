import type { Meta } from '@storybook/vue3-vite'

import BasicExample from './examples/basic.vue'
import CenterOriginExample from './examples/center-origin.vue'
import ContextExample from './examples/context.vue'
import ControlledExample from './examples/controlled.vue'
import DraggingIndicatorExample from './examples/dragging-indicator.vue'
import MinMaxExample from './examples/min-max.vue'
import OnEventExample from './examples/on-event.vue'
import RangeExample from './examples/range.vue'
import RootProviderExample from './examples/root-provider.vue'
import StepExample from './examples/step.vue'
import ThumbAlignmentExample from './examples/thumb-alignment.vue'
import ThumbCollisionExample from './examples/thumb-collision.vue'
import ThumbOverlapExample from './examples/thumb-overlap.vue'
import VerticalExample from './examples/vertical.vue'
import WithMarksExample from './examples/with-marks.vue'
import WithNumberInputExample from './examples/with-number-input.vue'
import WithTooltipExample from './examples/with-tooltip.vue'
import DisabledThumbExample from './examples/disabled-thumb.vue'
import LogScaleExample from './examples/log-scale.vue'

const meta: Meta = {
  title: 'Components / Slider',
}

export default meta

export const Basic = {
  render: () => ({
    components: { Component: BasicExample },
    template: '<Component />',
  }),
}

export const CenterOrigin = {
  render: () => ({
    components: { Component: CenterOriginExample },
    template: '<Component />',
  }),
}

export const Context = {
  render: () => ({
    components: { Component: ContextExample },
    template: '<Component />',
  }),
}

export const Controlled = {
  render: () => ({
    components: { Component: ControlledExample },
    template: '<Component />',
  }),
}

export const DraggingIndicator = {
  render: () => ({
    components: { Component: DraggingIndicatorExample },
    template: '<Component />',
  }),
}

export const MinMax = {
  render: () => ({
    components: { Component: MinMaxExample },
    template: '<Component />',
  }),
}

export const OnEvent = {
  render: () => ({
    components: { Component: OnEventExample },
    template: '<Component />',
  }),
}

export const Range = {
  render: () => ({
    components: { Component: RangeExample },
    template: '<Component />',
  }),
}

export const RootProvider = {
  render: () => ({
    components: { Component: RootProviderExample },
    template: '<Component />',
  }),
}

export const Step = {
  render: () => ({
    components: { Component: StepExample },
    template: '<Component />',
  }),
}

export const ThumbAlignment = {
  render: () => ({
    components: { Component: ThumbAlignmentExample },
    template: '<Component />',
  }),
}

export const ThumbCollision = {
  render: () => ({
    components: { Component: ThumbCollisionExample },
    template: '<Component />',
  }),
}

export const ThumbOverlap = {
  render: () => ({
    components: { Component: ThumbOverlapExample },
    template: '<Component />',
  }),
}

export const Vertical = {
  render: () => ({
    components: { Component: VerticalExample },
    template: '<Component />',
  }),
}

export const WithMarks = {
  render: () => ({
    components: { Component: WithMarksExample },
    template: '<Component />',
  }),
}

export const WithNumberInput = {
  render: () => ({
    components: { Component: WithNumberInputExample },
    template: '<Component />',
  }),
}

export const WithTooltip = {
  render: () => ({
    components: { Component: WithTooltipExample },
    template: '<Component />',
  }),
}

export const DisabledThumb = {
  render: () => ({
    components: { Component: DisabledThumbExample },
    template: '<Component />',
  }),
}

export const LogScale = {
  render: () => ({
    components: { Component: LogScaleExample },
    template: '<Component />',
  }),
}
