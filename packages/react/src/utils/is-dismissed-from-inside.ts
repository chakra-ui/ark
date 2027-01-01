'use client'

import { isDismissedFromInside as isDismissedFromInsideFn } from '@zag-js/dom-query/dismissable'

/** Lets Escape, Android's Back and a swipe dismiss it, but not an outside press or focus */
export const isDismissedFromInside = isDismissedFromInsideFn
