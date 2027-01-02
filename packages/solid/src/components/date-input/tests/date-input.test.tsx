import { DateInput } from '@ark-ui/solid/date-input'
import { parseDate, parseZonedDateTime } from '@internationalized/date'
import { render, screen, waitFor } from '@solidjs/testing-library'
import user from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { ComponentUnderTest } from './basic.tsx'
import { DateInputWithField, DateInputWithFieldItem } from './field.tsx'

describe('Date Input', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('should render label and exactly three spinbutton segments', () => {
    render(() => <ComponentUnderTest />)
    expect(screen.getByText('Date')).toBeInTheDocument()
    const segments = screen.getAllByRole('spinbutton')
    expect(segments).toHaveLength(3)
  })

  it('should focus segment on click', async () => {
    render(() => <ComponentUnderTest />)
    const [monthSegment] = screen.getAllByRole('spinbutton')
    await user.click(monthSegment)
    expect(monthSegment).toHaveFocus()
  })

  it('should be disabled when disabled prop is passed', () => {
    render(() => <ComponentUnderTest disabled />)
    screen.getAllByRole('spinbutton').forEach((segment) => {
      expect(segment).toHaveAttribute('data-disabled')
    })
  })

  it('should be readonly when readOnly prop is passed', () => {
    render(() => <ComponentUnderTest readOnly />)
    screen.getAllByRole('spinbutton').forEach((segment) => {
      expect(segment).toHaveAttribute('data-readonly')
    })
  })

  it('should display defaultValue', () => {
    render(() => <ComponentUnderTest defaultValue={[parseDate('2024-06-15')]} />)
    const [month, day, year] = screen.getAllByRole('spinbutton')
    expect(month).toHaveAttribute('aria-valuenow', '6')
    expect(day).toHaveAttribute('aria-valuenow', '15')
    expect(year).toHaveAttribute('aria-valuenow', '2024')
  })

  it('should mark segments invalid when invalid prop is passed', () => {
    render(() => <ComponentUnderTest invalid />)
    const root = document.querySelector('[data-date-input-root]')
    expect(root).toHaveAttribute('data-invalid')
  })

  it('should sync hidden input value when date is entered', async () => {
    render(() => <ComponentUnderTest name="date" defaultValue={[parseDate('2024-06-15')]} />)
    const hiddenInput = document.querySelector('input[data-date-input-hidden-input]')
    expect(hiddenInput).toHaveValue('6/15/2024')
  })

  it('should render timeZoneName segment for ZonedDateTime values', () => {
    render(() => (
      <ComponentUnderTest
        defaultValue={[parseZonedDateTime('2025-02-03T08:45:00[America/Los_Angeles]')]}
        granularity="minute"
      />
    ))
    expect(document.querySelector('[data-type="timeZoneName"]')).toBeInTheDocument()
  })

  it('should render each literal segment with its own text, not the first literal', () => {
    render(() => (
      <ComponentUnderTest
        defaultValue={[parseZonedDateTime('2025-02-03T08:45:00[America/Los_Angeles]')]}
        granularity="minute"
      />
    ))
    const literalSegments = document.querySelectorAll('[data-type="literal"]')
    const literalTexts = Array.from(literalSegments).map((segment) => segment.textContent)
    expect(literalTexts.length).toBeGreaterThan(1)
    expect(literalTexts).toContain('/')
    expect(literalTexts).toContain(':')
  })

  it('should hide timeZoneName segment when hideTimeZone is true', () => {
    render(() => (
      <ComponentUnderTest
        defaultValue={[parseZonedDateTime('2025-02-03T08:45:00[America/Los_Angeles]')]}
        granularity="minute"
        hideTimeZone
      />
    ))
    expect(document.querySelector('[data-type="timeZoneName"]')).not.toBeInTheDocument()
  })

  it('should sync hidden input values for range selection by index', () => {
    render(() => (
      <DateInput.Root
        name="date"
        selectionMode="range"
        defaultValue={[parseDate('2024-06-15'), parseDate('2024-06-20')]}
      >
        <DateInput.HiddenInput index={0} />
        <DateInput.HiddenInput index={1} />
      </DateInput.Root>
    ))

    const hiddenInputs = document.querySelectorAll<HTMLInputElement>('input[data-date-input-hidden-input]')
    expect(hiddenInputs).toHaveLength(2)
    expect(hiddenInputs[0]).toHaveValue('6/15/2024')
    expect(hiddenInputs[1]).toHaveValue('6/20/2024')
    expect(hiddenInputs[0]).toHaveAttribute('name', 'date')
    expect(hiddenInputs[1]).toHaveAttribute('name', 'date')
  })
})

describe('Date Input / Field', () => {
  it('should name both range groups with the field label', async () => {
    render(() => <DateInputWithField />)
    await waitFor(() => expect(screen.getAllByRole('group', { name: 'Trip dates' })).toHaveLength(2))
  })

  it('should describe both range groups with the helper and error text', async () => {
    render(() => <DateInputWithField invalid />)
    await waitFor(() => {
      for (const group of screen.getAllByRole('group', { name: 'Trip dates' })) {
        expect(group).toHaveAccessibleDescription('Additional Info Error Info')
      }
    })
  })

  it('should mark both groups as invalid', async () => {
    render(() => <DateInputWithField invalid />)
    for (const group of await screen.findAllByRole('group', { name: 'Trip dates' })) {
      expect(group).toHaveAttribute('data-invalid')
    }
  })

  it('should disable both groups', async () => {
    render(() => <DateInputWithField disabled />)
    for (const group of await screen.findAllByRole('group', { name: 'Trip dates' })) {
      expect(group).toHaveAttribute('data-disabled')
    }
  })

  it('should set the hidden inputs as required', async () => {
    const { container } = render(() => <DateInputWithField required />)
    await waitFor(() => {
      const inputs = container.querySelectorAll('input[aria-hidden="true"]')
      expect(inputs).toHaveLength(2)
      for (const input of inputs) expect(input).toBeRequired()
    })
  })
  it('should keep its own label inside a Field.Item without one', async () => {
    render(() => <DateInputWithFieldItem />)
    await waitFor(() => expect(screen.getByRole('group', { name: 'Departure' })).toBeInTheDocument())
  })

  it('should update a segment read in the SegmentContext callback', async () => {
    render(() => (
      <DateInput.Root defaultValue={[parseDate('2024-06-15')]}>
        <DateInput.Control>
          <DateInput.SegmentGroup>
            <DateInput.SegmentContext>
              {(segment) => (
                <>
                  <DateInput.Segment segment={segment} />
                  <output data-testid={segment.type}>{segment.text}</output>
                </>
              )}
            </DateInput.SegmentContext>
          </DateInput.SegmentGroup>
        </DateInput.Control>
      </DateInput.Root>
    ))
    const [month] = screen.getAllByRole('spinbutton')
    await user.click(month)
    await user.keyboard('{ArrowUp}')
    await waitFor(() => expect(month).toHaveAttribute('aria-valuenow', '7'))
    expect(screen.getByTestId('month')).toHaveTextContent('7')
  })
})
