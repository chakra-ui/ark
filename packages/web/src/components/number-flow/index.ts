import type { CallbackEvents } from '../../utils/events.js'
import './root.js'
import './parts.js'
import type { Api, Props } from '@zag-js/number-flow'
import type { RootElement, StateProperties } from '../../utils/define.js'
import type { NumberFlowDigit, NumberFlowSegments, NumberFlowSymbol, NumberFlowValueText } from './parts.js'

export type {
  Api as NumberFlowApi,
  DigitSegment as NumberFlowDigitSegment,
  Segment as NumberFlowSegment,
  SymbolSegment as NumberFlowSymbolSegment,
  SpinDetails as NumberFlowSpinDetails,
  SpinMode as NumberFlowSpinMode,
} from '@zag-js/number-flow'
export interface NumberFlowElement
  extends
    RootElement<Api, Props>,
    Pick<Props, 'ids' | 'formatOptions' | 'spinTiming' | 'transformTiming'>,
    StateProperties<Props, 'value'> {}

declare global {
  interface HTMLElementTagNameMap {
    'ark-number-flow': NumberFlowElement
    'ark-number-flow-segments': InstanceType<typeof NumberFlowSegments>
    'ark-number-flow-digit': InstanceType<typeof NumberFlowDigit>
    'ark-number-flow-symbol': InstanceType<typeof NumberFlowSymbol>
    'ark-number-flow-value-text': InstanceType<typeof NumberFlowValueText>
  }
}

export type NumberFlowEventMap = CallbackEvents<Props>
