import type * as infiniteScroll from '@zag-js/infinite-scroll'

export interface RootProps {
  /**
   * The number of items currently loaded.
   *
   * This is the growth signal: a load is only allowed when it has increased since the last one,
   * which is what makes an unbounded fetch loop impossible.
   */
  count: number
  /**
   * Whether automatic loading is paused.
   * @default false
   */
  disabled?: boolean
  /**
   * Which edge of the scroller triggers loading. Use `start` for reversed layouts.
   * @default "end"
   */
  edge?: infiniteScroll.Edge
  /**
   * Whether more items are available.
   * @default true
   */
  hasMore?: boolean
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements. Useful for composition.
   */
  ids?: infiniteScroll.ElementIds
  /**
   * Whether a load is in flight. When omitted, it is derived from the promise
   * returned by `onLoadMore`.
   */
  loading?: boolean
  /**
   * How far ahead of the edge to trigger. A number is a ratio of the viewport size
   * (`1` = one viewport ahead); a string is any CSS length.
   * @default 1
   */
  offset?: number | string
  /**
   * Called when the sentinel approaches the leading edge of the scroller.
   * If it returns a promise, the loading state is derived from it.
   */
  onLoadMore?: infiniteScroll.Props['onLoadMore']
  /**
   * The scroll axis.
   * @default "vertical"
   */
  orientation?: infiniteScroll.Orientation
  /**
   * Returns the scroll container. Use when the nearest scrolling ancestor of the sentinel
   * is not the right element, e.g. an external scroll area.
   */
  scrollEl?: () => HTMLElement | null
  /**
   * Specifies the localized strings that represent the element state.
   */
  translations?: infiniteScroll.IntlTranslations
}
