'use client'

import { Timeout } from '@zag-js/dom-query'
import { useEffect, useState } from 'react'

export interface UseTimeoutReturn {
  /**
   * Calls `fn` after `delay` milliseconds. Starting again replaces the pending call.
   */
  start: (delay: number, fn: VoidFunction) => void
  /**
   * Cancels the pending call
   */
  cancel: VoidFunction
  /**
   * Whether a call is pending
   */
  isActive: () => boolean
}

/**
 * A `setTimeout` with one pending call, cancelled when the component unmounts
 */
export function useTimeout(): UseTimeoutReturn {
  const [timeout] = useState(createTimeout)
  useEffect(() => timeout.cancel, [timeout])
  return timeout
}

function createTimeout(): UseTimeoutReturn {
  const timeout = Timeout.create()
  return {
    start: (delay, fn) => timeout.start(delay, fn),
    cancel: () => timeout.cancel(),
    isActive: () => timeout.isActive(),
  }
}
