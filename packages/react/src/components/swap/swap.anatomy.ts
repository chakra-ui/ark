'use client'

import { createAnatomy } from '@zag-js/utils/anatomy'

export const swapAnatomy = createAnatomy('swap', ['root', 'indicator'])

export const parts = swapAnatomy.build()
