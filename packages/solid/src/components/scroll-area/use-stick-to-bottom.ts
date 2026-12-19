import {
  type StickToBottom,
  type StickToBottomDetails,
  type TrackStickToBottomOptions,
  trackStickToBottom,
} from '@zag-js/dom-query/scroll'
import { type Accessor, createEffect, createMemo, createSignal } from 'solid-js'
import type { MaybeAccessor } from '../../types.ts'
import { runIfFn } from '../../utils/run-if-fn.ts'

export interface UseStickToBottomProps extends Omit<TrackStickToBottomOptions, 'content'> {}

export interface UseStickToBottomApi extends StickToBottomDetails {
  /**
   * Ref for the scrolling element, such as `ScrollArea.Viewport`
   */
  viewportRef: (node: HTMLElement | null) => void
  /**
   * Ref for the element that holds the rows, such as `ScrollArea.Content`
   */
  contentRef: (node: HTMLElement | null) => void
  /**
   * Scrolls to the end and follows again
   */
  scrollToBottom: (options?: { behavior?: ScrollBehavior | undefined }) => void
}

export interface UseStickToBottomReturn extends Accessor<UseStickToBottomApi> {}

const initialState: StickToBottomDetails = { following: true, atBottom: true, unseen: false }

export const useStickToBottom = (props?: MaybeAccessor<UseStickToBottomProps>): UseStickToBottomReturn => {
  const [viewport, setViewport] = createSignal<HTMLElement | null>(null)
  const [content, setContent] = createSignal<HTMLElement | null>(null)
  const [state, setState] = createSignal<StickToBottomDetails>(initialState)
  let tracker: StickToBottom | null = null

  createEffect(
    () => ({ viewport: viewport(), content: content(), options: runIfFn(props) ?? {} }),
    ({ viewport, content, options }) => {
      if (!viewport) return
      const { threshold, initial, anchor, onChange } = options
      tracker = trackStickToBottom(viewport, {
        content,
        threshold,
        initial,
        anchor,
        onChange(details) {
          setState(details)
          onChange?.(details)
        },
      })
      const current = tracker
      return () => {
        current.cleanup()
        if (tracker === current) tracker = null
      }
    },
  )

  const scrollToBottom = (options?: { behavior?: ScrollBehavior | undefined }) => {
    tracker?.scrollToBottom(options)
  }

  return createMemo(() => ({
    ...state(),
    viewportRef: setViewport,
    contentRef: setContent,
    scrollToBottom,
  }))
}
