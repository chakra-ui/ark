import type { Meta } from '@storybook/vue3-vite'

import ArrowExample from './examples/arrow.vue'
import BasicExample from './examples/basic.vue'
import ContextExample from './examples/context.vue'
import ControlledExample from './examples/controlled.vue'
import DelayExample from './examples/delay.vue'
import FollowCursorExample from './examples/follow-cursor.vue'
import MultipleTriggersExample from './examples/multiple-triggers.vue'
import PositioningExample from './examples/positioning.vue'
import RootProviderExample from './examples/root-provider.vue'
import WithCheckboxExample from './examples/with-checkbox.vue'
import WithDialogExample from './examples/with-dialog.vue'
import WithMenuItemExample from './examples/with-menu-item.vue'
import WithMenuTriggerExample from './examples/with-menu-trigger.vue'
import WithPopoverExample from './examples/with-popover.vue'
import WithinFixedExample from './examples/within-fixed.vue'
import AnimatedTriggersExample from './examples/animated-triggers.vue'
import ControlledMultipleTriggersExample from './examples/controlled-multiple-triggers.vue'
import DisabledReasonExample from './examples/disabled-reason.vue'
import TruncatedTextExample from './examples/truncated-text.vue'

const meta: Meta = {
  title: 'Components / Tooltip',
}

export default meta

export const Arrow = {
  render: () => ({
    components: { Component: ArrowExample },
    template: '<Component />',
  }),
}

export const Basic = {
  render: () => ({
    components: { Component: BasicExample },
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

export const Delay = {
  render: () => ({
    components: { Component: DelayExample },
    template: '<Component />',
  }),
}

export const MultipleTriggers = {
  render: () => ({
    components: { Component: MultipleTriggersExample },
    template: '<Component />',
  }),
}

export const Positioning = {
  render: () => ({
    components: { Component: PositioningExample },
    template: '<Component />',
  }),
}

export const RootProvider = {
  render: () => ({
    components: { Component: RootProviderExample },
    template: '<Component />',
  }),
}

export const WithCheckbox = {
  render: () => ({
    components: { Component: WithCheckboxExample },
    template: '<Component />',
  }),
}

export const WithDialog = {
  render: () => ({
    components: { Component: WithDialogExample },
    template: '<Component />',
  }),
}

export const WithMenuItem = {
  render: () => ({
    components: { Component: WithMenuItemExample },
    template: '<Component />',
  }),
}

export const WithMenuTrigger = {
  render: () => ({
    components: { Component: WithMenuTriggerExample },
    template: '<Component />',
  }),
}

export const WithPopover = {
  render: () => ({
    components: { Component: WithPopoverExample },
    template: '<Component />',
  }),
}

export const WithinFixed = {
  render: () => ({
    components: { Component: WithinFixedExample },
    template: '<Component />',
  }),
}

export const FollowCursor = {
  render: () => ({
    components: { Component: FollowCursorExample },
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

export const DisabledReason = {
  render: () => ({
    components: { Component: DisabledReasonExample },
    template: '<Component />',
  }),
}

export const TruncatedText = {
  render: () => ({
    components: { Component: TruncatedTextExample },
    template: '<Component />',
  }),
}
