import { renderExample } from '../../../.storybook/render-example.js'
import type { Meta, StoryObj } from '@storybook/html-vite'
import { mount as AsyncFilteringExample } from './examples/async-filtering.js'
import { mount as BasicExample } from './examples/basic.js'
import { mount as CheckboxItemsExample } from './examples/checkbox-items.js'
import { mount as CollectionExample } from './examples/collection.js'
import { mount as ContextLazyMountExample } from './examples/context-lazy-mount.js'
import { mount as ContextExample } from './examples/context.js'
import { mount as ControlledExample } from './examples/controlled.js'
import { mount as FilteringExample } from './examples/filtering.js'
import { mount as FilteringSubmenuExample } from './examples/filtering-submenu.js'
import { mount as GroupExample } from './examples/group.js'
import { mount as LinksExample } from './examples/links.js'
import { mount as MenuInDialogExample } from './examples/menu-in-dialog.js'
import { mount as MenuItemDialogExample } from './examples/menu-item-dialog.js'
import { mount as MultipleMenuExample } from './examples/multiple-menu.js'
import { mount as MultipleTriggersExample } from './examples/multiple-triggers.js'
import { mount as NestedExample } from './examples/nested.js'
import { mount as RadioItemsExample } from './examples/radio-items.js'
import { mount as SelectEventExample } from './examples/select-event.js'
import { mount as AnimatedTriggersExample } from './examples/animated-triggers.js'
import { mount as ControlledMultipleTriggersExample } from './examples/controlled-multiple-triggers.js'
import { mount as ContextMultipleTriggersExample } from './examples/context-multiple-triggers.js'
import { mount as DisabledItemsExample } from './examples/disabled-items.js'

const meta: Meta = { title: 'Components / Menu' }
export default meta

export const Basic: StoryObj = { name: 'Basic', render: renderExample(BasicExample) }

export const CheckboxItems: StoryObj = { name: 'Checkbox Items', render: renderExample(CheckboxItemsExample) }

export const Collection: StoryObj = { name: 'Collection', render: renderExample(CollectionExample) }

export const ContextLazyMount: StoryObj = { name: 'Context Lazy Mount', render: renderExample(ContextLazyMountExample) }

export const Context: StoryObj = { name: 'Context', render: renderExample(ContextExample) }

export const Controlled: StoryObj = { name: 'Controlled', render: renderExample(ControlledExample) }

export const Filtering: StoryObj = { name: 'Filtering', render: renderExample(FilteringExample) }

export const FilteringSubmenu: StoryObj = { name: 'Filtering Submenu', render: renderExample(FilteringSubmenuExample) }

export const Group: StoryObj = { name: 'Group', render: renderExample(GroupExample) }

export const Links: StoryObj = { name: 'Links', render: renderExample(LinksExample) }

export const MenuInDialog: StoryObj = { name: 'Menu In Dialog', render: renderExample(MenuInDialogExample) }

export const MenuItemDialog: StoryObj = { name: 'Menu Item Dialog', render: renderExample(MenuItemDialogExample) }

export const MultipleMenu: StoryObj = { name: 'Multiple Menu', render: renderExample(MultipleMenuExample) }

export const MultipleTriggers: StoryObj = { name: 'Multiple Triggers', render: renderExample(MultipleTriggersExample) }

export const Nested: StoryObj = { name: 'Nested', render: renderExample(NestedExample) }

export const RadioItems: StoryObj = { name: 'Radio Items', render: renderExample(RadioItemsExample) }

export const SelectEvent: StoryObj = { name: 'Select Event', render: renderExample(SelectEventExample) }

export const AsyncFiltering: StoryObj = { name: 'Async Filtering', render: renderExample(AsyncFilteringExample) }

export const AnimatedTriggers: StoryObj = { name: 'Animated Triggers', render: renderExample(AnimatedTriggersExample) }

export const ControlledMultipleTriggers: StoryObj = {
  name: 'Controlled Multiple Triggers',
  render: renderExample(ControlledMultipleTriggersExample),
}

export const ContextMultipleTriggers: StoryObj = {
  name: 'Context Multiple Triggers',
  render: renderExample(ContextMultipleTriggersExample),
}

export const DisabledItems: StoryObj = { name: 'Disabled Items', render: renderExample(DisabledItemsExample) }
