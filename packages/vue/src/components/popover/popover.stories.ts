import type { Meta } from '@storybook/vue3-vite'

import AnchorExample from './examples/anchor.vue'
import ArrowExample from './examples/arrow.vue'
import BasicExample from './examples/basic.vue'
import CloseBehaviorExample from './examples/close-behavior.vue'
import ContextExample from './examples/context.vue'
import ControlledExample from './examples/controlled.vue'
import ModalExample from './examples/modal.vue'
import MultipleTriggersExample from './examples/multiple-triggers.vue'
import NestedExample from './examples/nested.vue'
import PositioningExample from './examples/positioning.vue'
import RenderExample from './examples/render.vue'
import RenderStateExample from './examples/render-state.vue'
import RootProviderExample from './examples/root-provider.vue'
import SameWidthExample from './examples/same-width.vue'
import TextSelectionExample from './examples/text-selection.vue'
import WithDialogExample from './examples/with-dialog.vue'
import AnimatedTriggersExample from './examples/animated-triggers.vue'
import ControlledMultipleTriggersExample from './examples/controlled-multiple-triggers.vue'

const meta: Meta = {
  title: 'Components / Popover',
}

export default meta

export const Anchor = {
  render: () => ({
    components: { Component: AnchorExample },
    template: '<Component />',
  }),
}

export const Basic = {
  render: () => ({
    components: { Component: BasicExample },
    template: '<Component />',
  }),
}

export const Arrow = {
  render: () => ({
    components: { Component: ArrowExample },
    template: '<Component />',
  }),
}

export const CloseBehavior = {
  render: () => ({
    components: { Component: CloseBehaviorExample },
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

export const Modal = {
  render: () => ({
    components: { Component: ModalExample },
    template: '<Component />',
  }),
}

export const MultipleTriggers = {
  render: () => ({
    components: { Component: MultipleTriggersExample },
    template: '<Component />',
  }),
}

export const Nested = {
  render: () => ({
    components: { Component: NestedExample },
    template: '<Component />',
  }),
}

export const Positioning = {
  render: () => ({
    components: { Component: PositioningExample },
    template: '<Component />',
  }),
}

export const Render = {
  render: () => ({
    components: { Component: RenderExample },
    template: '<Component />',
  }),
}

export const RenderState = {
  render: () => ({
    components: { Component: RenderStateExample },
    template: '<Component />',
  }),
}

export const RootProvider = {
  render: () => ({
    components: { Component: RootProviderExample },
    template: '<Component />',
  }),
}

export const SameWidth = {
  render: () => ({
    components: { Component: SameWidthExample },
    template: '<Component />',
  }),
}

export const WithDialog = {
  render: () => ({
    components: { Component: WithDialogExample },
    template: '<Component />',
  }),
}

export const TextSelection = {
  render: () => ({
    components: { Component: TextSelectionExample },
    template: '<Component />',
  }),
}

export const AnimatedTriggers = {
  render: () => ({
    components: { Component: AnimatedTriggersExample },
    template: '<Component />',
  }),
}

export const ControlledMultipleTriggers = {
  render: () => ({
    components: { Component: ControlledMultipleTriggersExample },
    template: '<Component />',
  }),
}
