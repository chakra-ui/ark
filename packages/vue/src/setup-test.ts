/// <reference types="@testing-library/jest-dom" />
import '@testing-library/jest-dom'
import * as matchers from 'vitest-axe/matchers'
import { installDomShims } from '@zag-js/testing/dom'
import { expect } from 'vitest'

expect.extend(matchers)

installDomShims()
