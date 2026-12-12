import * as marquee from '@zag-js/marquee'

import { num, str } from '../../utils/attrs.js'
import { defineRoot } from '../../utils/define.js'
import { root } from './shared.js'

const dirOf = (el: Element) =>
  (el.parentElement?.closest('[dir]')?.getAttribute('dir') ?? undefined) as 'ltr' | 'rtl' | undefined

const bool = (el: Element, name: string) => (el.hasAttribute(name) ? el.getAttribute(name) !== 'false' : undefined)

defineRoot<marquee.Api>({
  tag: root,
  machine: marquee.machine,
  connect: marquee.connect,

  attributes: [
    'side',
    'speed',
    'delay',
    'loop-count',
    'spacing',
    'auto-fill',
    'pause-on-interaction',
    'reverse',
    'playing',
    'default-playing',
  ],
  properties: ['ids', 'translations'],
  state: {
    playing: {
      get: (api) => api.playing,
      set: (api, value) => (value ? api.play() : api.pause()),
    },
  },
  props: (el) => ({
    side: str<marquee.Side>(el, 'side'),
    speed: num(el, 'speed'),
    delay: num(el, 'delay'),
    loopCount: num(el, 'loop-count'),
    spacing: str(el, 'spacing'),
    autoFill: el.hasAttribute('auto-fill'),
    pauseOnInteraction: el.hasAttribute('pause-on-interaction'),
    reverse: el.hasAttribute('reverse'),
    playing: bool(el, 'playing'),
    defaultPlaying: bool(el, 'default-playing'),
    dir: dirOf(el),
  }),

  actions: {
    restart: (api) => api.restart(),
  },

  events: {
    onPlayingChange: 'playingchange',
    onLoopComplete: 'loopcomplete',
    onComplete: 'complete',
  },

  rootProps: (api) => api.getRootProps(),
})
