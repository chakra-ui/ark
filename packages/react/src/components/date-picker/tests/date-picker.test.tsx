import { act, render, screen, waitFor } from '@testing-library/react'
import user from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { parseDate } from '@ark-ui/react/date-picker'
import { ComponentUnderTest } from './basic.tsx'
import { DatePickerWithField, DatePickerWithFieldItem } from './field.tsx'
import { MonthPicker } from '../examples/month-picker.tsx'
import { YearPicker } from '../examples/year-picker.tsx'

describe('Date Picker', () => {
  it('should disable month and year options outside min and max', async () => {
    await act(async () =>
      render(
        <ComponentUnderTest
          min={parseDate('2024-03-01')}
          max={parseDate('2025-10-31')}
          defaultFocusedValue={parseDate('2024-06-15')}
        />,
      ),
    )

    const months = [...document.querySelectorAll<HTMLOptionElement>('[data-date-picker-month-select] option')]
    expect(months.filter((option) => option.disabled).map((option) => option.value)).toEqual(['1', '2'])

    const years = [...document.querySelectorAll<HTMLOptionElement>('[data-date-picker-year-select] option')]
    expect(years.length).toBeGreaterThan(0)
    for (const option of years) {
      const year = Number(option.value)
      expect(option.disabled).toBe(year < 2024 || year > 2025)
    }
  })

  it('should have no a11y violations', async () => {
    const { container } = await act(async () => render(<ComponentUnderTest />))
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should be able to lazy mount', async () => {
    render(<ComponentUnderTest lazyMount />)

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Open calendar' }))
    await waitFor(() => expect(screen.getByTestId('positioner')).toBeInTheDocument())

    await user.click(screen.getByRole('button', { name: 'Close calendar' }))
    expect(screen.getByTestId('positioner')).toBeInTheDocument()
  })

  it('should lazy mount and unmount on exit', async () => {
    render(<ComponentUnderTest lazyMount unmountOnExit />)

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Open calendar' }))
    await waitFor(() => expect(screen.getByTestId('positioner')).toBeVisible())

    await user.click(screen.getByRole('button', { name: 'Close calendar' }))
    await waitFor(() => expect(screen.queryByTestId('positioner')).not.toBeInTheDocument())
  })

  it('should be fully controlled (true)', async () => {
    render(<ComponentUnderTest open={true} />)

    const closeButton = screen.getByRole('button', { name: 'Close calendar' })

    expect(closeButton).toBeVisible()

    await user.click(closeButton)
    expect(closeButton).toBeVisible()
  })

  it('should be fully controlled (false)', async () => {
    render(<ComponentUnderTest open={false} />)

    const closeButton = screen.queryByRole('button', { name: 'Close calendar' })
    expect(closeButton).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Open calendar' }))
    expect(closeButton).not.toBeInTheDocument()
  })
})

describe('Date Picker / table cells', () => {
  const inView = (view: string, selector: string) => [...document.querySelectorAll(`[data-view="${view}"] ${selector}`)]
  const cells = (view: string) => inView(view, 'td[data-date-picker-table-cell]')
  const triggers = (view: string) => inView(view, '[data-date-picker-table-cell-trigger]')

  it('should give month cells and triggers their props', async () => {
    render(<MonthPicker />)

    await waitFor(() => expect(triggers('month')).toHaveLength(12))
    expect(cells('month')).toHaveLength(12)
    for (const cell of cells('month')) expect(cell).toHaveAttribute('role', 'gridcell')
    expect(triggers('month').map((trigger) => trigger.getAttribute('data-value'))).toEqual(
      Array.from({ length: 12 }, (_, index) => String(index + 1)),
    )
    for (const trigger of triggers('month')) expect(trigger).toHaveAttribute('data-view', 'month')
    expect(triggers('month')[0]).toHaveAttribute('aria-label', expect.stringMatching(/^January \d{4}$/))
  })

  it('should give year cells and triggers their props', async () => {
    render(<YearPicker />)

    await waitFor(() => expect(triggers('year').length).toBeGreaterThan(9))
    expect(cells('year')).toHaveLength(triggers('year').length)
    for (const cell of cells('year')) expect(cell).toHaveAttribute('role', 'gridcell')
    for (const trigger of triggers('year')) {
      expect(trigger).toHaveAttribute('data-view', 'year')
      expect(trigger.getAttribute('data-value')).toMatch(/^\d{4}$/)
      expect(trigger).toHaveAttribute('aria-label', trigger.getAttribute('data-value'))
    }
  })
})

describe('Date Picker / Field', () => {
  it('should name both range inputs with the field label', async () => {
    render(<DatePickerWithField />)
    await waitFor(() => expect(screen.getAllByRole('textbox', { name: 'Trip dates' })).toHaveLength(2))
  })

  it('should describe both range inputs with the helper and error text', async () => {
    render(<DatePickerWithField invalid />)
    await waitFor(() => {
      for (const input of screen.getAllByRole('textbox')) {
        expect(input).toHaveAccessibleDescription('Additional Info Error Info')
      }
    })
  })

  it('should mark both inputs as invalid', async () => {
    render(<DatePickerWithField invalid />)
    for (const input of screen.getAllByRole('textbox')) expect(input).toHaveAttribute('aria-invalid', 'true')
  })

  it('should disable both inputs', async () => {
    render(<DatePickerWithField disabled />)
    for (const input of screen.getAllByRole('textbox')) expect(input).toBeDisabled()
  })

  it('should set both inputs as required', async () => {
    render(<DatePickerWithField required />)
    for (const input of screen.getAllByRole('textbox')) expect(input).toBeRequired()
  })

  it('should set both inputs as readonly', async () => {
    render(<DatePickerWithField readOnly />)
    for (const input of screen.getAllByRole('textbox')) expect(input).toHaveAttribute('readonly')
  })
  it('should name an input inside Field.Item with the item label', async () => {
    render(<DatePickerWithFieldItem />)
    await waitFor(() => expect(screen.getByRole('textbox', { name: 'Departure' })).toBeInTheDocument())
  })
})
