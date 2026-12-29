import { Format } from '@ark-ui/svelte/format'
import { render } from '@testing-library/svelte'
import ByteSizesExample from '../examples/byte-sizes.svelte'
import ByteWithLocaleExample from '../examples/byte-with-locale.svelte'
import NumberWithCurrencyExample from '../examples/number-with-currency.svelte'
import NumberWithLocaleExample from '../examples/number-with-locale.svelte'
import NumberWithPercentageExample from '../examples/number-with-percentage.svelte'
import RelativeTimeShortExample from '../examples/relative-time-short.svelte'
import TimeWithAmPmLabelsExample from '../examples/time-with-am-pm-labels.svelte'
import TimeWithDateExample from '../examples/time-with-date.svelte'

const texts = (container: Element, selector: string) =>
  Array.from(container.querySelectorAll(selector), (el) => el.textContent?.trim())

describe('Format', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('should format a number with its Intl options', () => {
    const { container } = render(NumberWithCurrencyExample)

    expect(container).toHaveTextContent('$1,234.45')
  })

  it('should apply fraction digit options', () => {
    const { container } = render(NumberWithPercentageExample)

    expect(container).toHaveTextContent('14.50%')
  })

  it('should format a number in the locale from LocaleProvider', () => {
    const { container } = render(NumberWithLocaleExample)

    expect(container).toHaveTextContent('1.450,45')
  })

  it('should pick a unit for each byte size', () => {
    const { container } = render(ByteSizesExample)

    expect(texts(container, 'span')).toEqual(['50 B', '5 kB', '5 MB', '5 GB'])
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

  it('should update when the value and options change', async () => {
    const { container, rerender } = render(Format.Number, { props: { value: 1450.45 } })
    expect(container).toHaveTextContent('1,450.45')

    await rerender({ value: 2000 })
    expect(container).toHaveTextContent('2,000')

    await rerender({ value: 2000, formatStyle: 'currency', formatCurrency: 'EUR' })
    expect(container).toHaveTextContent('€2,000.00')
  })

  it('should format a date relative to now', () => {
    vi.useFakeTimers({ now: new Date('2026-01-10T00:00:00Z') })
    const { container } = render(Format.RelativeTime, {
      props: { value: new Date('2026-01-05T00:00:00Z'), formatNumeric: 'auto' },
    })

    expect(container).toHaveTextContent('5 days ago')
  })

  it('should format a relative time in the short style', () => {
    vi.useFakeTimers({ now: new Date('2025-05-05T03:00:00Z') })
    const { container } = render(RelativeTimeShortExample)

    expect(container).toHaveTextContent('3 hr. ago')
  })
})
