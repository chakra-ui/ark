export type {
  ElementIds as ScrollAreaElementIds,
  ScrollToEdge as ScrollAreaScrollToEdge,
  ScrollToDetails as ScrollAreaScrollToDetails,
  ScrollToEdgeDetails as ScrollAreaScrollToEdgeDetails,
} from '@zag-js/scroll-area'
export { default as ScrollAreaContext, type ScrollAreaContextProps } from './scroll-area-context.vue'
export {
  default as ScrollAreaContent,
  type ScrollAreaContentBaseProps,
  type ScrollAreaContentProps,
} from './scroll-area-content.vue'
export {
  default as ScrollAreaCorner,
  type ScrollAreaCornerBaseProps,
  type ScrollAreaCornerProps,
  type ScrollAreaCornerState,
} from './scroll-area-corner.vue'
export {
  default as ScrollAreaRoot,
  type ScrollAreaRootBaseProps,
  type ScrollAreaRootProps,
} from './scroll-area-root.vue'
export {
  default as ScrollAreaRootProvider,
  type ScrollAreaRootProviderBaseProps,
  type ScrollAreaRootProviderProps,
} from './scroll-area-root-provider.vue'
export {
  default as ScrollAreaScrollbar,
  type ScrollAreaScrollbarBaseProps,
  type ScrollAreaScrollbarProps,
  type ScrollAreaScrollbarState,
} from './scroll-area-scrollbar.vue'
export {
  default as ScrollAreaThumb,
  type ScrollAreaThumbBaseProps,
  type ScrollAreaThumbProps,
} from './scroll-area-thumb.vue'
export {
  default as ScrollAreaViewport,
  type ScrollAreaViewportBaseProps,
  type ScrollAreaViewportProps,
} from './scroll-area-viewport.vue'
export { scrollAreaAnatomy } from './scroll-area.anatomy.ts'
export { useScrollArea, type UseScrollAreaProps, type UseScrollAreaReturn } from './use-scroll-area.ts'
export { useScrollAreaContext, type UseScrollAreaContext } from './use-scroll-area-context.ts'
export { useStickToBottom, type UseStickToBottomProps, type UseStickToBottomReturn } from './use-stick-to-bottom.ts'
export type { StickToBottomDetails as ScrollAreaStickToBottomDetails } from '@zag-js/dom-query/scroll'

export * as ScrollArea from './scroll-area.ts'
