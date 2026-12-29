import { Format } from '@ark-ui/solid/format'
import { LocaleProvider } from '@ark-ui/solid/locale'
import { render } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { ByteSizes } from '../examples/byte-sizes.tsx'
import { ByteWithLocale } from '../examples/byte-with-locale.tsx'
import { ByteWithUnitDisplay } from '../examples/byte-with-unit-display.tsx'
import { NumberWithCurrency } from '../examples/number-with-currency.tsx'
import { NumberWithLocale } from '../examples/number-with-locale.tsx'
import { NumberWithPercentage } from '../examples/number-with-percentage.tsx'
import { RelativeTimeShort } from '../examples/relative-time-short.tsx'
import { TimeWithAmPmLabels } from '../examples/time-with-am-pm-labels.tsx'
import { TimeWithDate } from '../examples/time-with-date.tsx'

describe('Format', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('should format a number with its options', () => {
    const { container } = render(() => <NumberWithCurrency />)

    expect(container).toHaveTextContent('$1,234.45')
  })

  it('should apply fraction digit options', () => {
    const { container } = render(() => <NumberWithPercentage />)

    expect(container).toHaveTextContent('14.50%')
  })

  it('should take the locale from the locale provider', () => {
    const { container } = render(() => <NumberWithLocale />)

    expect(container).toHaveTextContent('1.450,45')
  })

  it('should pick a unit for each byte size', () => {
    const { container } = render(() => <ByteSizes />)

    expect(Array.from(container.querySelectorAll('span'), (el) => el.textContent)).toEqual([
      '50 B',
      '5 kB',
      '5 MB',
      '5 GB',
    ])
  })

  it('should format bytes for the closest locale provider', () => {
    const { container } = render(() => <ByteWithLocale />)

    expect(container).toHaveTextContent('de-DE:1,45 kB')
    expect(container).toHaveTextContent('zh-CN:1.45 kB')
  })

  it('should format bytes with the unit display', () => {
    const { container } = render(() => <ByteWithUnitDisplay />)

    expect(container).toHaveTextContent('narrow:50.3kB')
    expect(container).toHaveTextContent('short:50.3 kB')
    expect(container).toHaveTextContent('long:50.3 kilobytes')
  })

  it('should format a time with custom am and pm labels', () => {
    const { container } = render(() => <TimeWithAmPmLabels />)

    expect(container).toHaveTextContent('5:15 evening')
  })

  it('should format the time of a full date', () => {
    const { container } = render(() => <TimeWithDate />)

    expect(container).toHaveTextContent('18:45')
  })

  it('should update when the value, options and locale change', () => {
    const [value, setValue] = createSignal(1450.45)
    const [currency, setCurrency] = createSignal<string>()
    const [locale, setLocale] = createSignal('en-US')
    const { container } = render(() => (
      <LocaleProvider locale={locale()}>
        <Format.Number value={value()} formatStyle={currency() ? 'currency' : undefined} formatCurrency={currency()} />
      </LocaleProvider>
    ))
    expect(container).toHaveTextContent('1,450.45')

    setValue(2000)
    flush()
    expect(container).toHaveTextContent('2,000')

    setCurrency('EUR')
    flush()
    expect(container).toHaveTextContent('€2,000.00')

    setLocale('de-DE')
    flush()
    expect(container).toHaveTextContent('2.000,00 €')
  })

  it('should format a relative time against now', () => {
    vi.useFakeTimers({ now: new Date('2026-01-10T00:00:00Z') })
    const { container } = render(() => (
      <Format.RelativeTime value={new Date('2026-01-05T00:00:00Z')} formatNumeric="auto" />
    ))

    expect(container).toHaveTextContent('5 days ago')
  })

  it('should format a relative time in the short style', () => {
    vi.useFakeTimers({ now: new Date('2025-05-05T03:00:00Z') })
    const { container } = render(() => <RelativeTimeShort />)

    expect(container).toHaveTextContent('3 hr. ago')
  })
})
