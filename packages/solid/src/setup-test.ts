/// <reference types="@testing-library/jest-dom" />
import '@testing-library/jest-dom/vitest'
import 'vitest-axe/extend-expect'
import { installDomShims } from '@zag-js/testing/dom'

installDomShims()
