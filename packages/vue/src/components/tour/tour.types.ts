import type * as tour from '@zag-js/tour'

export interface RootProps {
  /**
   * Whether the user can dismiss the tour with Escape or an outside press. A function is asked on each attempt with
   * its `reason` and `target`; return `false` to keep it open.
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
