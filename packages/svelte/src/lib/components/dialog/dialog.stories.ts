import type { Meta } from '@storybook/svelte'

import AlertDialogExample from './examples/alert-dialog.svelte'
import AsyncActionExample from './examples/async-action.svelte'
import BasicExample from './examples/basic.svelte'
import ConfirmationExample from './examples/confirmation.svelte'
import ContextExample from './examples/context.svelte'
import ControlledExample from './examples/controlled.svelte'
import FinalFocusExample from './examples/final-focus.svelte'
import InitialFocusExample from './examples/initial-focus.svelte'
import InsideScrollExample from './examples/inside-scroll.svelte'
import LazyMountExample from './examples/lazy-mount.svelte'
import MultipleTriggersExample from './examples/multiple-triggers.svelte'
import NestedExample from './examples/nested.svelte'
import NonModalExample from './examples/non-modal.svelte'
import OpenFromMenuExample from './examples/open-from-menu.svelte'
import OutsideScrollExample from './examples/outside-scroll.svelte'
import RootProviderExample from './examples/root-provider.svelte'
import WithFormExample from './examples/with-form.svelte'
import ControlledMultipleTriggersExample from './examples/controlled-multiple-triggers.svelte'

const meta: Meta = {
  title: 'Components / Dialog',
}

export default meta

export const AlertDialog = {
  render: () => ({
    Component: AlertDialogExample,
  }),
}

export const AsyncAction = {
  render: () => ({
    Component: AsyncActionExample,
  }),
}

export const Basic = {
  render: () => ({
    Component: BasicExample,
  }),
}

export const Confirmation = {
  render: () => ({
    Component: ConfirmationExample,
  }),
}

export const Context = {
  render: () => ({
    Component: ContextExample,
  }),
}

export const Controlled = {
  render: () => ({
    Component: ControlledExample,
  }),
}

export const FinalFocus = {
  render: () => ({
    Component: FinalFocusExample,
  }),
}

export const InitialFocus = {
  render: () => ({
    Component: InitialFocusExample,
  }),
}

export const InsideScroll = {
  render: () => ({
    Component: InsideScrollExample,
  }),
}

export const LazyMount = {
  render: () => ({
    Component: LazyMountExample,
  }),
}

export const MultipleTriggers = {
  render: () => ({
    Component: MultipleTriggersExample,
  }),
}

export const Nested = {
  render: () => ({
    Component: NestedExample,
  }),
}

export const NonModal = {
  render: () => ({
    Component: NonModalExample,
  }),
}

export const OpenFromMenu = {
  render: () => ({
    Component: OpenFromMenuExample,
  }),
}

export const OutsideScroll = {
  render: () => ({
    Component: OutsideScrollExample,
  }),
}

export const RootProvider = {
  render: () => ({
    Component: RootProviderExample,
  }),
}

export const WithForm = {
  render: () => ({
    Component: WithFormExample,
  }),
}

export const ControlledMultipleTriggers = {
  render: () => ({
    Component: ControlledMultipleTriggersExample,
  }),
}
