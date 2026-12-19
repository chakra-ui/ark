import { AnimationFrame } from '@zag-js/dom-query'
import { onScopeDispose } from 'vue'

export interface UseAnimationFrameReturn {
  /**
   * Calls `fn` on the next animation frame. Requesting again replaces the pending call.
   * If `fn` returns a function, it runs on cancel or before the next request.
   */
  request: (fn: VoidFunction | (() => VoidFunction)) => void
  /**
   * Cancels the pending call and runs its cleanup
   */
  cancel: VoidFunction
  /**
   * Whether a call is pending
   */
  isActive: () => boolean
}

/**
 * A `requestAnimationFrame` with one pending call, cancelled when the component unmounts
 */
export function useAnimationFrame(): UseAnimationFrameReturn {
  const frame = AnimationFrame.create()
  onScopeDispose(frame.cancel)
  return {
    request: (fn) => frame.request(fn),
    cancel: () => frame.cancel(),
    isActive: () => frame.isActive(),
  }
}
