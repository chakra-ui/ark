import type { Meta, StoryObj } from '@storybook/html-vite'

import { renderExample } from '../../../.storybook/render-example.js'
import { mount as BasicExample } from './examples/basic.js'
import { mount as ControlledExample } from './examples/controlled.js'
import { mount as IndentBackgroundExample } from './examples/indent-background.js'
import { mount as ModalExample } from './examples/modal.js'
import { mount as MultipleTriggersExample } from './examples/multiple-triggers.js'
import { mount as NestedExample } from './examples/nested.js'
import { mount as NoDragAreaExample } from './examples/no-drag-area.js'
import { mount as NonDraggableExample } from './examples/non-draggable.js'
import { mount as ScrollableExample } from './examples/scrollable.js'
import { mount as SnapPointsExample } from './examples/snap-points.js'
import { mount as SwipeDirectionExample } from './examples/swipe-direction.js'
import { mount as ActionSheetExample } from './examples/action-sheet.js'
import { mount as SwipeAreaExample } from './examples/swipe-area.js'

const meta: Meta = { title: 'Components / Drawer' }
export default meta

export const Basic: StoryObj = { name: 'Basic', render: renderExample(BasicExample) }

export const Controlled: StoryObj = { name: 'Controlled', render: renderExample(ControlledExample) }

export const IndentBackground: StoryObj = {
  name: 'Indent Background',
  render: renderExample(IndentBackgroundExample),
}

export const Modal: StoryObj = { name: 'Modal', render: renderExample(ModalExample) }

export const MultipleTriggers: StoryObj = {
  name: 'Multiple Triggers',
  render: renderExample(MultipleTriggersExample),
}

export const Nested: StoryObj = { name: 'Nested', render: renderExample(NestedExample) }

export const NoDragArea: StoryObj = { name: 'No Drag Area', render: renderExample(NoDragAreaExample) }

export const NonDraggable: StoryObj = { name: 'Non Draggable', render: renderExample(NonDraggableExample) }

export const Scrollable: StoryObj = { name: 'Scrollable', render: renderExample(ScrollableExample) }

export const SnapPoints: StoryObj = { name: 'Snap Points', render: renderExample(SnapPointsExample) }

export const SwipeDirection: StoryObj = { name: 'Swipe Direction', render: renderExample(SwipeDirectionExample) }

export const ActionSheet: StoryObj = { name: 'Action Sheet', render: renderExample(ActionSheetExample) }

export const SwipeArea: StoryObj = { name: 'Swipe Area', render: renderExample(SwipeAreaExample) }
