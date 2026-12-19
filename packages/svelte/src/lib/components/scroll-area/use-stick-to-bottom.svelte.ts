import type { Accessor } from '$lib/types.js'
import {
  type StickToBottom,
  type StickToBottomDetails,
  type TrackStickToBottomOptions,
  trackStickToBottom,
} from '@zag-js/dom-query/scroll'
import { type MaybeFunction, runIfFn } from '@zag-js/utils'

export interface UseStickToBottomProps extends Omit<TrackStickToBottomOptions, 'content'> {}

export interface UseStickToBottomApi extends StickToBottomDetails {
  /**
   * Attachment for the scrolling element, such as `ScrollArea.Viewport`
   */
  viewportRef: (node: HTMLElement) => () => void
  /**
   * Attachment for the element that holds the rows, such as `ScrollArea.Content`
   */
  contentRef: (node: HTMLElement) => () => void
  /**
   * Scrolls to the end and follows again
   */
  scrollToBottom: (options?: { behavior?: ScrollBehavior | undefined }) => void
}

export interface UseStickToBottomReturn extends Accessor<UseStickToBottomApi> {}

export const useStickToBottom = (props?: MaybeFunction<UseStickToBottomProps>): UseStickToBottomReturn => {
  let viewport = $state<HTMLElement | null>(null)
  let content = $state<HTMLElement | null>(null)
  let details = $state<StickToBottomDetails>({ following: true, atBottom: true, unseen: false })
  let tracker: StickToBottom | null = null

  $effect(() => {
    if (!viewport) return
    const { threshold, initial, anchor, onChange } = runIfFn(props) ?? {}
    const current = trackStickToBottom(viewport, {
      content,
      threshold,
      initial,
      anchor,
      onChange(next) {
        details = next
        onChange?.(next)
      },
    })
    tracker = current
    return () => {
      current.cleanup()
      if (tracker === current) tracker = null
    }
  })

  const viewportRef = (node: HTMLElement) => {
    viewport = node
    return () => {
      viewport = null
    }
  }

  const contentRef = (node: HTMLElement) => {
    content = node
    return () => {
      content = null
    }
  }

  const scrollToBottom = (options?: { behavior?: ScrollBehavior | undefined }) => {
    tracker?.scrollToBottom(options)
  }

  const api: UseStickToBottomApi = {
    get following() {
      return details.following
    },
    get atBottom() {
      return details.atBottom
    },
    get unseen() {
      return details.unseen
    },
    viewportRef,
    contentRef,
    scrollToBottom,
  }

  return () => api
}
