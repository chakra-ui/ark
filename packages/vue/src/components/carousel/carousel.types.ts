import type * as carousel from '@zag-js/carousel'

export interface RootProps {
  /**
   * Whether to allow scrolling via dragging with mouse
   * @default false
   */
  allowMouseDrag?: boolean
  /**
   * Autoplay settings. `true` uses the defaults: a 4000ms delay, paused while the pointer is over the carousel.
   * Setting it also makes autoplay start, unless `defaultPlaying` or `playing` says otherwise.
   * @default false
   */
  autoPlay?: boolean | { delay?: number | undefined; pauseOnHover?: boolean | undefined }
  /**
   * Whether to enable variable width slides.
   * @default false
   */
  autoSize?: boolean
  /**
   * The total number of slides.
   * Useful for SSR to render the initial snap points.
   */
  count: number
  /**
   * The initial page to scroll to when rendered.
   * Use when you don't need to control the page of the carousel.
   * @default 0
   */
  defaultPage?: number
  /**
   * Whether autoplay starts rotating, when uncontrolled.
   * It doesn't start when the user prefers reduced motion; the autoplay trigger still starts it.
   * @default !!autoPlay
   */
  defaultPlaying?: boolean
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements in the carousel. Useful for composition.
   */
  ids?: carousel.ElementIds
  /**
   * The threshold for determining if an item is in view.
   * @default 0.6
   */
  inViewThreshold?: number | number[]
  /**
   * Whether the carousel should loop around.
   * @default false
   */
  loop?: boolean
  /**
   * The orientation of the element.
   * @default "horizontal"
   */
  orientation?: 'horizontal' | 'vertical'
  /**
   * The controlled page of the carousel.
   */
  page?: number
  /**
   * Whether autoplay is rotating, when controlled.
   */
  playing?: boolean
  /**
   * The number of slides to scroll at a time.
   *
   * When set to `auto`, the number of slides to scroll is determined by the
   * `slidesPerPage` property.
   *
   * @default "auto"
   */
  slidesPerMove?: number | 'auto'
  /**
   * The number of slides to show at a time.
   * @default 1
   */
  slidesPerPage?: number
  /**
   * The snap type of the item.
   * @default "mandatory"
   */
  snapType?: 'proximity' | 'mandatory'
  /**
   * The amount of space between items.
   * @default "0px"
   */
  spacing?: string
  /**
   * The localized messages to use.
   */
  translations?: carousel.IntlTranslations
}

export type RootEmits = {
  /**
   * Function called when the drag status changes.
   */
  dragStatusChange: [details: carousel.DragStatusDetails]
  /**
   * Function called when the page changes.
   */
  pageChange: [details: carousel.PageChangeDetails]
  /**
   * Function called when autoplay starts or stops.
   * Each page autoplay turns is reported by `onPageChange` with `reason: "autoplay"`.
   */
  playingChange: [details: carousel.PlayingChangeDetails]
  /**
   * The callback fired when the carousel page changes.
   */
  'update:page': [page: number]
  /**
   * The callback fired when autoplay starts or stops.
   */
  'update:playing': [playing: boolean]
}
