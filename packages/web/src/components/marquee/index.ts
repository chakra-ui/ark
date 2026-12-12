import type { CallbackEvents } from '../../utils/events.js'
import './root.js'
import './parts.js'
import type { Api, Props } from '@zag-js/marquee'
import type { ActionMethods, RootElement, StateProperties } from '../../utils/define.js'
import type { MarqueeContent, MarqueeEdge, MarqueeItem, MarqueeViewport } from './parts.js'

export type { Api as MarqueeApi, PlayingChangeDetails as MarqueePlayingChangeDetails } from '@zag-js/marquee'
export interface MarqueeElement
  extends
    ActionMethods<Api, 'restart'>,
    RootElement<Api, Props>,
    Pick<Props, 'ids' | 'translations'>,
    StateProperties<Props, 'playing'> {}

declare global {
  interface HTMLElementTagNameMap {
    'ark-marquee': MarqueeElement
    'ark-marquee-viewport': InstanceType<typeof MarqueeViewport>
    'ark-marquee-content': InstanceType<typeof MarqueeContent>
    'ark-marquee-item': InstanceType<typeof MarqueeItem>
    'ark-marquee-edge': InstanceType<typeof MarqueeEdge>
  }
}

export type MarqueeEventMap = CallbackEvents<Props>
