import { renderExample } from '../../../.storybook/render-example.js'
import type { Meta, StoryObj } from '@storybook/html-vite'
import { mount as AllowParentSelectionExample } from './examples/allow-parent-selection.js'
import { mount as BasicExample } from './examples/basic.js'
import { mount as ControlledExample } from './examples/controlled.js'
import { mount as EventsExample } from './examples/events.js'
import { mount as HoverTriggerExample } from './examples/hover-trigger.js'
import { mount as LazyMountExample } from './examples/lazy-mount.js'
import { mount as MultipleExample } from './examples/multiple.js'
import { mount as WithFieldExample } from './examples/with-field.js'

const meta: Meta = { title: 'Components / Cascade Select' }
export default meta

export const AllowParentSelection: StoryObj = {
  name: 'Allow Parent Selection',
  render: renderExample(AllowParentSelectionExample),
}

export const Basic: StoryObj = { name: 'Basic', render: renderExample(BasicExample) }

export const Controlled: StoryObj = { name: 'Controlled', render: renderExample(ControlledExample) }

export const Events: StoryObj = { name: 'Events', render: renderExample(EventsExample) }

export const HoverTrigger: StoryObj = { name: 'Hover Trigger', render: renderExample(HoverTriggerExample) }

export const LazyMount: StoryObj = { name: 'Lazy Mount', render: renderExample(LazyMountExample) }

export const Multiple: StoryObj = { name: 'Multiple', render: renderExample(MultipleExample) }

export const WithField: StoryObj = { name: 'With Field', render: renderExample(WithFieldExample) }
