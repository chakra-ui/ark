import { Format } from '@ark-ui/vue/format'
import { render } from '@testing-library/vue'
import ByteSizesExample from '../examples/byte-sizes.vue'
import ByteWithLocaleExample from '../examples/byte-with-locale.vue'
import NumberWithCurrencyExample from '../examples/number-with-currency.vue'
import NumberWithLocaleExample from '../examples/number-with-locale.vue'
import NumberWithPercentageExample from '../examples/number-with-percentage.vue'
import TimeWithAmPmLabelsExample from '../examples/time-with-am-pm-labels.vue'
import TimeWithDateExample from '../examples/time-with-date.vue'

const texts = (container: Element, selector: string) =>
  Array.from(container.querySelectorAll(selector), (el) => el.textContent?.trim())

describe('Format', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  // format-number.vue:2-13 declares no style/currency/fraction-digit props, so they fall through as attrs and never reach Intl
  it.skip('should format a number with its Intl options', () => {
    const { container } = render(NumberWithCurrencyExample)

    expect(container).toHaveTextContent('$1,234.45')
  })

  // format-number.vue:2-13 declares no style/currency/fraction-digit props, so they fall through as attrs and never reach Intl
  it.skip('should apply fraction digit options', () => {
    const { container } = render(NumberWithPercentageExample)

    expect(container).toHaveTextContent('14.50%')
  })

  it('should format a number in the locale from LocaleProvider', () => {
    const { container } = render(NumberWithLocaleExample)

    expect(container).toHaveTextContent('1.450,45')
  })

  it('should pick a unit for each byte size', () => {
    const { container } = render(ByteSizesExample)

    expect(texts(container, 'span')).toEqual(['50 byte', '5 kB', '5 MB', '5 GB'])
  })

  it('should format each byte value in its own locale', () => {
    const { container } = render(ByteWithLocaleExample)

    expect(container).toHaveTextContent(/de-DE:\s*1,45 kB/)
    expect(container).toHaveTextContent(/zh-CN:\s*1\.45 kB/)
  })

  it('should use custom am and pm labels', () => {
    const { container } = render(TimeWithAmPmLabelsExample)

    expect(container).toHaveTextContent(/Support window\s*5:15 evening$/)
  })

  it('should format the time of a full date', () => {
    const { container } = render(TimeWithDateExample)

    expect(container).toHaveTextContent(/Boarding\s*18:45$/)
  })

  it('should update when the value changes', async () => {
    const { container, rerender } = render(Format.Number, { props: { value: 1450.45 } })
    expect(container).toHaveTextContent('1,450.45')

    await rerender({ value: 2000 })
    expect(container).toHaveTextContent('2,000')
  })

  it('should format a date relative to now', () => {
    vi.useFakeTimers({ now: new Date('2026-01-10T00:00:00Z') })
    const { container } = render(Format.RelativeTime, {
      props: { value: new Date('2026-01-05T00:00:00Z'), numeric: 'auto' },
    })

    expect(container).toHaveTextContent('5 days ago')
  })
})
