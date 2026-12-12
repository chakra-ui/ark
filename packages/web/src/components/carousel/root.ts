import * as carousel from '@zag-js/carousel'
import { createSharedMutationObserver } from '@zag-js/dom-query/observe'
import { controlled, num, numbers, str } from '../../utils/attrs.js'
import { defineRoot } from '../../utils/define.js'
import { itemTag, ownParts, root } from './shared.js'

const slidesObserver = createSharedMutationObserver({ subtree: true, childList: true })

const count = (el: HTMLElement) => num(el, 'count') ?? ownParts(el, itemTag).length

function autoPlay(el: HTMLElement): carousel.Props['autoPlay'] {
  if (!el.hasAttribute('auto-play')) return false
  const delay = num(el, 'auto-play')
  return delay == null || Number.isNaN(delay) ? true : { delay }
}

function slidesPerMove(el: HTMLElement): carousel.Props['slidesPerMove'] {
  const value = str(el, 'slides-per-move')
  return value === 'auto' ? value : num(el, 'slides-per-move')
}

defineRoot<carousel.Api>({
  properties: ['ids', 'translations'],

  tag: root,
  machine: carousel.machine,
  connect: carousel.connect,
  attributes: [
    'count',
    'page',
    'default-page',
    'orientation',
    'slides-per-page',
    'slides-per-move',
    'auto-size',
    'auto-play',
    'playing',
    'default-playing',
    'allow-mouse-drag',
    'loop',
    'spacing',
    'snap-type',
    'in-view-threshold',
  ],
  state: {
    page: {
      get: (api) => api.page,
      set: (api, value) => api.scrollTo(Number(value)),
    },
    playing: {
      get: (api) => api.isPlaying,
      set: (api, value) => (value ? api.play() : api.pause()),
    },
  },

  actions: {
    scrollNext: (api, instant?: boolean) => api.scrollNext(instant),
    scrollPrevious: (api, instant?: boolean) => api.scrollPrevious(instant),
  },

  props: (el) => {
    const threshold = numbers(el, 'in-view-threshold')
    return {
      count: count(el),
      page: num(el, 'page'),
      defaultPage: num(el, 'default-page'),
      orientation: str<'horizontal' | 'vertical'>(el, 'orientation'),
      slidesPerPage: num(el, 'slides-per-page'),
      slidesPerMove: slidesPerMove(el),
      autoSize: el.hasAttribute('auto-size'),
      autoPlay: autoPlay(el),
      playing: controlled(el, 'playing'),
      defaultPlaying: controlled(el, 'default-playing'),
      allowMouseDrag: el.hasAttribute('allow-mouse-drag'),
      loop: el.hasAttribute('loop'),
      spacing: str(el, 'spacing'),
      snapType: str<'proximity' | 'mandatory'>(el, 'snap-type'),
      inViewThreshold: threshold?.length === 1 ? threshold[0] : threshold,
    }
  },
  events: {
    onPageChange: 'pagechange',
    onDragStatusChange: 'dragstatuschange',
    onPlayingChange: 'playingchange',
  },
  setup: (el) => {
    let last = count(el)
    return slidesObserver.observe(el, () => {
      const next = count(el)
      if (next === last) return
      last = next
      el.refresh()
    })
  },
  rootProps: (api) => api.getRootProps(),
})
