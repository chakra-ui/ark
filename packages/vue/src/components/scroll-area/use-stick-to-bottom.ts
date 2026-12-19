import {
  type StickToBottom,
  type StickToBottomDetails,
  type TrackStickToBottomOptions,
  trackStickToBottom,
} from '@zag-js/dom-query/scroll'
import { type ComputedRef, type MaybeRefOrGetter, computed, shallowRef, toValue, watchEffect } from 'vue'
import { type MaybeElement, unrefElement } from '../../utils/unref-element.ts'

export interface UseStickToBottomProps extends Omit<TrackStickToBottomOptions, 'content'> {}

export interface UseStickToBottomApi extends StickToBottomDetails {
  /**
   * Ref for the scrolling element, such as `ScrollArea.Viewport`
   */
  viewportRef: (node: unknown) => void
  /**
   * Ref for the element that holds the rows, such as `ScrollArea.Content`
   */
  contentRef: (node: unknown) => void
  /**
   * Scrolls to the end and follows again
   */
  scrollToBottom: (options?: { behavior?: ScrollBehavior | undefined }) => void
}

export interface UseStickToBottomReturn extends ComputedRef<UseStickToBottomApi> {}

const initialState: StickToBottomDetails = { following: true, atBottom: true, unseen: false }

const toHTMLElement = (node: unknown): HTMLElement | null => {
  const el = unrefElement(node as MaybeElement)
  return el instanceof HTMLElement ? el : null
}

export const useStickToBottom = (props: MaybeRefOrGetter<UseStickToBottomProps> = {}): UseStickToBottomReturn => {
  const viewport = shallowRef<HTMLElement | null>(null)
  const content = shallowRef<HTMLElement | null>(null)
  const state = shallowRef<StickToBottomDetails>(initialState)
  let tracker: StickToBottom | null = null

  watchEffect(
    (onCleanup) => {
      const viewportEl = viewport.value
      if (!viewportEl) return
      const { threshold, initial, anchor } = toValue(props)
      const instance = trackStickToBottom(viewportEl, {
        content: content.value,
        threshold,
        initial,
        anchor,
        onChange(details) {
          state.value = details
          toValue(props).onChange?.(details)
        },
      })
      tracker = instance
      onCleanup(() => {
        instance.cleanup()
        if (tracker === instance) tracker = null
      })
    },
    { flush: 'post' },
  )

  const viewportRef = (node: unknown) => {
    viewport.value = toHTMLElement(node)
  }

  const contentRef = (node: unknown) => {
    content.value = toHTMLElement(node)
  }

  const scrollToBottom = (options?: { behavior?: ScrollBehavior | undefined }) => {
    tracker?.scrollToBottom(options)
  }

  return computed(() => ({ ...state.value, viewportRef, contentRef, scrollToBottom }))
}
