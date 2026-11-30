import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'

import { mount as Basic } from '../examples/basic.js'
import { mount as Composition } from '../examples/composition.js'
import { mount as Formatting } from '../examples/formatting.js'
import { mount as PrefixSuffix } from '../examples/prefix-suffix.js'
import { mount as Pricing } from '../examples/pricing.js'
import { mount as Trend } from '../examples/trend.js'
import { mount as WithTimer } from '../examples/with-timer.js'
import { mount } from '../../../test-utils.js'
import styles from 'styles/number-flow.module.css'

const user = userEvent.setup()

afterEach(() => {
  document.body.innerHTML = ''
})

const digits = (flow: Element) => Array.from(flow.querySelectorAll('[data-number-flow-digit]'))

test('number flow renders a digit per place and announces the value', async () => {
  mount(Basic)
  const flow = document.querySelector('ark-number-flow')!
  await waitFor(() => expect(digits(flow)).toHaveLength(4))
  expect(flow.querySelector('[data-number-flow-digit-track]')).toBeInTheDocument()
  expect(document.querySelector('ark-number-flow-value-text')).toHaveTextContent('1,248')
})

test('number flow updates when the value property changes and reuses its digits', async () => {
  mount(Basic)
  const flow = document.querySelector('ark-number-flow')!
  await waitFor(() => expect(digits(flow)).toHaveLength(4))
  const first = digits(flow)[0]
  await user.click(screen.getByRole('button', { name: 'Follow' }))
  await waitFor(() => expect(flow.value).toBe(1249))
  await waitFor(() => expect(flow.api?.valueText).toBe('1,249'))
  expect(digits(flow)[0]).toBe(first)
})

test('number flow renders prefix and suffix as symbols', async () => {
  mount(PrefixSuffix)
  const flow = document.querySelector('ark-number-flow')!
  await waitFor(() => expect(flow.querySelectorAll('[data-number-flow-symbol]').length).toBeGreaterThan(0))
  expect(flow.querySelector('[data-key=prefix]')).toHaveTextContent('~')
  expect(flow.querySelector('[data-key=suffix]')).toHaveTextContent('req/s')
})

test('number flow formats with formatOptions', async () => {
  mount(Formatting)
  const texts = () => Array.from(document.querySelectorAll('ark-number-flow-value-text'), (el) => el.textContent)
  await waitFor(() => expect(texts()[0]).toBe('$48,250.75'))
  expect(texts()[1]).toBe('+12.4%')
  expect(texts()[2]).toBe('1.3M')
})

test('number flow follows a countdown timer and resets with it', async () => {
  mount(WithTimer)
  const [minutes, seconds] = document.querySelectorAll('ark-number-flow')
  await waitFor(() => expect([minutes.value, seconds.value]).toEqual([5, 0]))
  await user.click(screen.getByRole('button', { name: 'Start' }))
  await waitFor(() => expect(minutes.value).toBe(4), { timeout: 3000 })
  await user.click(screen.getByRole('button', { name: 'Reset' }))
  await waitFor(() => expect([minutes.value, seconds.value]).toEqual([5, 0]))
})

test('number flow renders the initial timer value in place and rolls on change', async () => {
  mount(WithTimer)
  const [minutes, seconds] = document.querySelectorAll('ark-number-flow')
  await document.querySelector('ark-timer')!.ready
  await waitFor(() => expect([minutes.api?.valueText, seconds.api?.valueText]).toEqual(['05', '00']))
  expect(minutes).toHaveAttribute('data-state', 'idle')
  expect(seconds).toHaveAttribute('data-state', 'idle')
  minutes.value = 4
  await waitFor(() => expect(minutes).toHaveAttribute('data-state', 'rolling'))
})

test('pricing switches the price and caption with the billing period', async () => {
  mount(Pricing)
  const flow = document.querySelector('ark-number-flow')!
  await waitFor(() => expect(flow.value).toBe(24))
  await user.click(screen.getByRole('button', { name: 'Yearly' }))
  await waitFor(() => expect(flow.value).toBe(19.2))
  expect(screen.getByRole('button', { name: 'Yearly' })).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByText(/You save 20%/)).toBeInTheDocument()
})

test('trend moves the price and its change badge together', async () => {
  vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] })
  try {
    mount(Trend)
    const [change, price] = document.querySelectorAll('ark-number-flow')
    await waitFor(() => expect(price.value).toBe(182.4))
    vi.advanceTimersByTime(1600)
    await waitFor(() => expect(price.value).not.toBe(182.4))
    expect(change.value).toBeCloseTo((price.value - 182.4) / 182.4)
    const badge = change.closest('[data-trend]')!
    expect(badge.getAttribute('data-trend')).toBe(change.value >= 0 ? 'up' : 'down')
  } finally {
    vi.useRealTimers()
  }
})

test('composition stamps a template per segment so fraction digits and the currency style apart', async () => {
  mount(Composition)
  const flow = document.querySelector('ark-number-flow')!
  await waitFor(() => expect(document.querySelector('ark-number-flow-value-text')).toHaveTextContent('$1,299.99'))
  expect(styles.Fraction).toMatch(/\w/)
  const stamped = () => Array.from(flow.querySelectorAll('ark-number-flow-digit'))
  const fractions = () => stamped().filter((digit) => digit.classList.contains(styles.Fraction))

  expect(stamped()).toHaveLength(6)
  expect(fractions().map((digit) => digit.getAttribute('data-place'))).toEqual(['-1', '-2'])
  expect(stamped().every((digit) => digit.hasAttribute('data-number-flow-digit'))).toBe(true)
  expect(stamped()[0].querySelector('[data-number-flow-digit-track]')!.children).toHaveLength(
    flow.api!.digitCells.length,
  )

  const currency = flow.querySelector(`ark-number-flow-symbol.${styles.Currency}`)!
  expect(currency).toHaveAttribute('data-type', 'currency')
  expect(currency).toHaveTextContent('$')
  const symbols = Array.from(flow.querySelectorAll('ark-number-flow-symbol'), (el) => el.getAttribute('data-type'))
  expect(symbols).toEqual(['currency', 'group', 'decimal'])
  expect(flow.querySelectorAll('ark-number-flow-segments > span')).toHaveLength(0)

  const ones = flow.querySelector('ark-number-flow-digit[data-place="0"]')
  flow.value = 42.5
  await waitFor(() => expect(flow.api?.valueText).toBe('$42.50'))
  await waitFor(() => expect(fractions().map((digit) => digit.getAttribute('data-place'))).toEqual(['-1', '-2']))
  expect(flow.querySelector('ark-number-flow-digit[data-place="0"]')).toBe(ones)
  expect(flow.querySelector(`.${styles.Currency}`)).toHaveTextContent('$')
})

test('the update button sets a new total', async () => {
  mount(Composition)
  const flow = document.querySelector('ark-number-flow')!
  await waitFor(() => expect(flow.value).toBe(1299.99))
  vi.spyOn(Math, 'random').mockReturnValue(0.5)
  await user.click(screen.getByRole('button', { name: 'Update total' }))
  vi.restoreAllMocks()
  await waitFor(() => expect(flow.value).toBe(2500))
})

test('composition templates match signs, percent and compact symbols, and skip empty templates', async () => {
  document.body.innerHTML = /* html */ `
    <ark-number-flow default-value="-1234.5">
      <ark-number-flow-segments>
        <template></template>
        <template type="minusSign plusSign"><ark-number-flow-symbol class="sign"></ark-number-flow-symbol></template>
        <template type="percentSign compact"><ark-number-flow-symbol class="unit"></ark-number-flow-symbol></template>
        <template kind="symbol"><ark-number-flow-symbol></ark-number-flow-symbol></template>
        <template kind="digit"><ark-number-flow-digit></ark-number-flow-digit></template>
      </ark-number-flow-segments>
    </ark-number-flow>`
  const flow = document.querySelector('ark-number-flow')!
  const sign = () => flow.querySelector('ark-number-flow-symbol.sign')
  const unit = () => flow.querySelector('ark-number-flow-symbol.unit')

  await waitFor(() => expect(sign()).toHaveTextContent('-'))
  expect(flow.querySelectorAll('ark-number-flow-digit')).toHaveLength(5)
  expect(unit()).toBeNull()

  flow.formatOptions = { style: 'percent', signDisplay: 'exceptZero' }
  flow.value = 0.25
  await waitFor(() => expect(flow.querySelector('.sign[data-type="plusSign"]')).toHaveTextContent('+'))
  expect(unit()).toHaveTextContent('%')

  flow.formatOptions = { notation: 'compact' }
  flow.value = 1284000
  await waitFor(() => expect(flow.api!.valueText).toBe('1.3M'))
  await waitFor(() => expect(flow.querySelector('.unit[data-type="compact"]')).toHaveTextContent('M'))
  expect(flow.querySelectorAll('ark-number-flow-segments > span')).toHaveLength(0)
})
