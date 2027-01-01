import '@ark-ui/web/collapsible'
import { mount } from '../../test-utils.js'

test('puts the default display in a layer declared before the page styles', () => {
  const insertRule = vi.spyOn(CSSStyleSheet.prototype, 'insertRule').mockReturnValue(0)
  const pageStyles = document.createElement('style')
  document.head.append(pageStyles)

  mount((root) => {
    root.innerHTML = '<ark-collapsible></ark-collapsible>'
  })

  const rules = insertRule.mock.calls.map(([rule]) => rule)
  expect(rules).toContain('@layer ark-ui;')
  expect(rules).toContain('@layer ark-ui{:where(ark-collapsible){display:block}}')
  expect(rules.every((rule) => rule.startsWith('@layer ark-ui'))).toBe(true)
  expect(document.head.firstElementChild).not.toBe(pageStyles)
  expect(document.head.firstElementChild?.tagName).toBe('STYLE')
})
