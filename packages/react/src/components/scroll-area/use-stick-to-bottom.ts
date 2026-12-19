'use client'

import {
  type StickToBottom,
  type StickToBottomDetails,
  type TrackStickToBottomOptions,
  trackStickToBottom,
} from '@zag-js/dom-query/scroll'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useEvent } from '../../utils/use-event.ts'

export interface UseStickToBottomProps extends Omit<TrackStickToBottomOptions, 'content'> {}

export interface UseStickToBottomReturn extends StickToBottomDetails {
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

const initialState: StickToBottomDetails = { following: true, atBottom: true, unseen: false }

export const useStickToBottom = (props: UseStickToBottomProps = {}): UseStickToBottomReturn => {
  const { threshold, initial, anchor } = props
  const [viewport, setViewport] = useState<HTMLElement | null>(null)
  const [content, setContent] = useState<HTMLElement | null>(null)
  const [state, setState] = useState<StickToBottomDetails>(initialState)
  const trackerRef = useRef<StickToBottom | null>(null)
  const onChange = useEvent(props.onChange)

  useEffect(() => {
    if (!viewport) return
    const tracker = trackStickToBottom(viewport, {
      content,
      threshold,
      initial,
      anchor,
      onChange(details) {
        setState(details)
        onChange?.(details)
      },
    })
    trackerRef.current = tracker
    return () => {
      tracker.cleanup()
      trackerRef.current = null
    }
  }, [viewport, content, threshold, initial, anchor, onChange])

  const scrollToBottom = useCallback((options?: { behavior?: ScrollBehavior | undefined }) => {
    trackerRef.current?.scrollToBottom(options)
  }, [])

  return { ...state, viewportRef: setViewport, contentRef: setContent, scrollToBottom }
}
