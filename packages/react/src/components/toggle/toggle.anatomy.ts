'use client'

import { createAnatomy } from '@zag-js/utils/anatomy'

export const toggleAnatomy = createAnatomy('toggle', ['root', 'indicator'])

export const parts = toggleAnatomy.build()
