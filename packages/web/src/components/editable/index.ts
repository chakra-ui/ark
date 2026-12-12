import type { CallbackEvents } from '../../utils/events.js'
import './root.js'
import './parts.js'
import type { Api, Props } from '@zag-js/editable'
import type { ActionMethods, RootElement } from '../../utils/define.js'
import type { FunctionProperties } from '../../utils/events.js'
import type { EditableInput, EditablePreview } from './parts.js'

export type {
  Api as EditableApi,
  CancelDetails as EditableCancelDetails,
  CommitDetails as EditableCommitDetails,
  EditingValueChangeDetails as EditableEditingValueChangeDetails,
  InteractOutsideDetails as EditableInteractOutsideDetails,
} from '@zag-js/editable'
export interface EditableElement
  extends
    ActionMethods<Api, 'edit' | 'commit' | 'cancel'>,
    RootElement<Api, Props>,
    FunctionProperties<Props>,
    Pick<Props, 'ids'> {}

declare global {
  interface HTMLElementTagNameMap {
    'ark-editable': EditableElement
    'ark-editable-input': InstanceType<typeof EditableInput>
    'ark-editable-preview': InstanceType<typeof EditablePreview>
  }
}

export type EditableEventMap = CallbackEvents<Props>
