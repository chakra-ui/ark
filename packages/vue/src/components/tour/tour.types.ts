import type * as tour from '@zag-js/tour'

export interface RootProps {
  /**
   * Whether the user can dismiss it with Escape, an outside press or focus, or a swipe. A function is asked on each
   * attempt with its `reason` and `target`; return `false` to keep it open, like when there are unsaved changes.
   * @default true
   */
  dismissable?: tour.Dismissable
  /**
   * The unique identifier of the machine.
   */
  id?: string
  /**
   * The ids of the elements in the tour. Useful for composition.
   */
  ids?: tour.ElementIds
  /**
   * Whether to allow keyboard navigation (right/left arrow keys to navigate between steps)
   * @default true
   */
  keyboardNavigation?: boolean
  /**
   * Prevents interaction with the rest of the page while the tour is open
   * @default false
   */
  preventInteraction?: boolean
  /**
   * Function to scroll the step target into view.
   * Defaults to `scrollIntoView` with the nearest alignment.
   */
  scrollToTargetFn?: (details: tour.ScrollToTargetDetails) => void
  /**
   * The offsets to apply to the spotlight
   * @default "{ x: 10, y: 10 }"
   */
  spotlightOffset?: tour.Point
  /**
   * The radius of the spotlight clip path
   * @default 4
   */
  spotlightRadius?: number
  /**
   * The steps of the tour
   */
  steps?: tour.StepDetails[]
  /**
   * How long to wait, in milliseconds, for a step's target to appear before the tour
   * ends with the `not-found` status. Pass `Infinity` to wait indefinitely.
   * @default 3000
   */
  targetTimeout?: number
  /**
   * The translations for the tour
   */
  translations?: tour.IntlTranslations
}

export type RootEmits = {
  /**
   * Callback when the tour is opened or closed
   */
  statusChange: [details: tour.StatusChangeDetails]
  /**
   * Callback when the highlighted step changes
   */
  stepChange: [details: tour.StepChangeDetails]
  /**
   * Callback when the steps change
   */
  stepsChange: [details: tour.StepsChangeDetails]
  /**
   * Function called when the animation ends in the closed state
   */
  exitComplete: []
}
