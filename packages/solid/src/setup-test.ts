/// <reference types="@testing-library/jest-dom" />
import '@testing-library/jest-dom/vitest'
import 'vitest-axe/extend-expect'
import { installDomShims } from '@zag-js/testing/dom'

installDomShims()

const strictReads: string[] = []
const warn = console.warn
console.warn = (...args) => {
  if (String(args[0]).startsWith('[STRICT_READ_UNTRACKED]')) strictReads.push(String(args[0]))
  else warn(...args)
}

// Solid warns when a value that can change is read only once
afterEach(() => {
  expect(strictReads.splice(0)).toEqual([])
})
