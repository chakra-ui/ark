import '@ark-ui/web/collapsible'
import { mount } from '../../test-utils.js'

test('puts the default display in the ark-ui layer', () => {
  const insertRule = vi.spyOn(CSSStyleSheet.prototype, 'insertRule').mockReturnValue(0)

  mount((root) => {
    root.innerHTML = '<ark-collapsible></ark-collapsible>'
  })

  const rules = insertRule.mock.calls.map(([rule]) => rule)
  expect(rules).toContain('@layer ark-ui{:where(ark-collapsible){display:block}}')
  expect(rules.every((rule) => rule.startsWith('@layer ark-ui{'))).toBe(true)
})
