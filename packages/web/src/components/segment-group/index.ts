import type { CallbackEvents } from '../../utils/events.js'
import './root.js'
import './parts.js'
import type { Api, Props } from '@zag-js/segmented-control'
import type { RootElement, StateProperties } from '../../utils/define.js'
import type {
  SegmentGroupHiddenInput,
  SegmentGroupIndicator,
  SegmentGroupItem,
  SegmentGroupItemText,
  SegmentGroupLabel,
} from './parts.js'

export type { Api as SegmentGroupApi } from '@zag-js/segmented-control'
export interface SegmentGroupElement
  extends RootElement<Api, Props>, Pick<Props, 'ids'>, StateProperties<Props, 'value'> {}

declare global {
  interface HTMLElementTagNameMap {
    'ark-segment-group': SegmentGroupElement
    'ark-segment-group-label': InstanceType<typeof SegmentGroupLabel>
    'ark-segment-group-indicator': InstanceType<typeof SegmentGroupIndicator>
    'ark-segment-group-item': InstanceType<typeof SegmentGroupItem>
    'ark-segment-group-item-text': InstanceType<typeof SegmentGroupItemText>
    'ark-segment-group-hidden-input': InstanceType<typeof SegmentGroupHiddenInput>
  }
}

export type SegmentGroupEventMap = CallbackEvents<Props>
