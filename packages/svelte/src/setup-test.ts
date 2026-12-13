/// <reference types="@testing-library/jest-dom" />
import '@testing-library/svelte/vitest'
import '@testing-library/jest-dom/vitest'

import { expect } from 'vitest'
import * as matchers from 'vitest-axe/matchers'
import { installDomShims } from '@zag-js/testing/dom'

expect.extend(matchers)

installDomShims()
