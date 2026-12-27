import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'

import { mount as Basic } from '../examples/basic.js'
import { mount as DefaultValue } from '../examples/default-value.js'
import { mount as LeadingZeros } from '../examples/leading-zeros.js'
import { mount as TimeZone } from '../examples/time-zone.js'
import { mount as UnavailableDates } from '../examples/unavailable-dates.js'
import { mount as WithClearButton } from '../examples/with-clear-button.js'
import { mount } from '../../../test-utils.js'
import '../../field/index.js'

const user = userEvent.setup()

const segments = () => screen.getAllByRole('spinbutton')

const hiddenInput = () => document.querySelector('ark-date-input-hidden-input input')

const findSegments = async () => {
  await waitFor(() => expect(segments()).toHaveLength(3))
  return segments()
}

test('typing digits fills each segment and reports a keyboard change', async () => {
  mount(Basic)
  const dateInput = document.querySelector('ark-date-input')!
  const changes: { value: string[]; source: unknown }[] = []
  dateInput.addEventListener('valuechange', (event) => {
    const { value, source } = event.detail
    changes.push({ value: value.map(String), source })
  })
  const [month, day, year] = await findSegments()

  await user.click(month)
  await user.keyboard('06152024')

  await waitFor(() => expect(month).toHaveAttribute('aria-valuenow', '6'))
  expect(day).toHaveAttribute('aria-valuenow', '15')
  expect(year).toHaveAttribute('aria-valuenow', '2024')
  await waitFor(() => expect(changes.at(-1)).toEqual({ value: ['2024-06-15'], source: 'keyboard' }))
  await waitFor(() => expect(dateInput.value.map(String)).toEqual(['2024-06-15']))
})

test('arrow keys move between segments and step the focused one', async () => {
  mount(DefaultValue)
  await waitFor(() => expect(hiddenInput()).toHaveValue('6/15/2024'))
  const [month, day] = segments()

  month.focus()
  await user.keyboard('{ArrowUp}')

  await waitFor(() => expect(month).toHaveAttribute('aria-valuenow', '7'))

  await user.keyboard('{ArrowRight}')

  await waitFor(() => expect(day).toHaveFocus())

  await user.keyboard('{ArrowUp}')

  await waitFor(() => expect(day).toHaveAttribute('aria-valuenow', '16'))
  await waitFor(() => expect(hiddenInput()).toHaveValue('7/16/2024'))

  await user.keyboard('{ArrowLeft}')

  await waitFor(() => expect(month).toHaveFocus())
})

test('the clear button empties the date and focuses the first segment', async () => {
  mount(WithClearButton)
  const [month] = await findSegments()
  await user.click(month)
  await user.keyboard('06152024')
  await waitFor(() => expect(hiddenInput()).toHaveValue('6/15/2024'))

  await user.click(screen.getByRole('button', { name: 'Clear date' }))

  await waitFor(() => expect(hiddenInput()).toHaveValue(''))
  for (const segment of segments()) expect(segment).toHaveAttribute('data-placeholder-shown', '')
  await waitFor(() => expect(segments()[0]).toHaveFocus())
})

test('the date is submitted with its form', async () => {
  mount(Basic)
  const form = document.createElement('form')
  form.innerHTML = /* html */ `
  <ark-date-input name="date" default-value="2024-06-15">
    <ark-date-input-control>
      <ark-date-input-segment-group></ark-date-input-segment-group>
    </ark-date-input-control>
    <ark-date-input-hidden-input></ark-date-input-hidden-input>
  </ark-date-input>`

  document.body.append(form)

  await waitFor(() => expect(form.querySelectorAll('ark-date-input-segment[role=spinbutton]')).toHaveLength(3))
  await waitFor(() => expect(new FormData(form).get('date')).toBe('6/15/2024'))
})

test('should-force-leading-zeros pads the month and day, and can be turned off', async () => {
  mount(LeadingZeros)
  const [month, day] = await findSegments()
  await waitFor(() => expect(month).toHaveTextContent('06'))
  expect(day).toHaveTextContent('05')

  await user.click(screen.getByRole('checkbox', { name: 'Force leading zeros' }))

  await waitFor(() => expect(month).toHaveTextContent(/^6$/))
  expect(day).toHaveTextContent(/^5$/)
})

test('a zoned default value shows its time zone until hide-time-zone is set', async () => {
  mount(TimeZone)
  const dateInput = document.querySelector('ark-date-input')!
  await waitFor(() => expect(dateInput.value.map(String)).toEqual(['2025-02-03T08:45:00-08:00[America/Los_Angeles]']))
  const zone = () => document.querySelector('ark-date-input-segment[data-type="timeZoneName"]')
  await waitFor(() => expect(zone()).not.toBeNull())

  await user.click(screen.getByRole('checkbox', { name: 'Hide time zone' }))

  await waitFor(() => expect(zone()).toBeNull())
})

test('an unavailable date marks the input invalid', async () => {
  mount(UnavailableDates)
  const dateInput = document.querySelector('ark-date-input')!
  const [, day] = await findSegments()
  expect(dateInput).not.toHaveAttribute('data-invalid')

  day.focus()
  await user.keyboard('{ArrowUp}')

  await waitFor(() => expect(dateInput).toHaveAttribute('data-invalid'))
  expect(screen.getByText('We don’t deliver on weekends or public holidays.')).toBeInTheDocument()
})

const mountInField = (attributes = '') =>
  mount((root) => {
    root.innerHTML = /* html */ `
      <ark-field ${attributes}>
        <ark-field-label><label>Trip dates</label></ark-field-label>
        <ark-date-input selection-mode="range">
          <ark-date-input-control>
            <ark-date-input-segment-group index="0"></ark-date-input-segment-group>
            <ark-date-input-segment-group index="1"></ark-date-input-segment-group>
          </ark-date-input-control>
          <ark-date-input-hidden-input index="0"></ark-date-input-hidden-input>
          <ark-date-input-hidden-input index="1"></ark-date-input-hidden-input>
        </ark-date-input>
        <ark-field-helper-text>Additional Info</ark-field-helper-text>
        <ark-field-error-text>Error Info</ark-field-error-text>
      </ark-field>`
  })

describe('inside a field', () => {
  test('the field label names both ends of a range', async () => {
    mountInField()
    await waitFor(() => expect(screen.getAllByRole('group', { name: 'Trip dates' })).toHaveLength(2))
  })

  test('the helper and error text describe both ends of a range', async () => {
    mountInField('invalid')
    await waitFor(() => {
      for (const control of screen.getAllByRole('group', { name: 'Trip dates' })) {
        expect(control).toHaveAccessibleDescription('Additional Info Error Info')
      }
    })
  })

  test('disabled, invalid and required reach both groups', async () => {
    mountInField('disabled invalid required')
    await waitFor(() => {
      for (const group of screen.getAllByRole('group', { name: 'Trip dates' })) {
        expect(group).toHaveAttribute('data-disabled')
        expect(group).toHaveAttribute('data-invalid')
      }
      const inputs = document.querySelectorAll('ark-date-input-hidden-input input')
      expect(inputs).toHaveLength(2)
      for (const input of inputs) expect(input).toBeRequired()
    })
  })

  test('a state set on the field later reaches the control', async () => {
    mountInField()
    await waitFor(() => expect(screen.getAllByRole('group', { name: 'Trip dates' })).toHaveLength(2))
    document.querySelector('ark-field')!.setAttribute('disabled', '')
    await waitFor(() => expect(document.querySelector('ark-date-input')!.state).toMatchObject({ disabled: true }))
  })

  test('a label added later names the control', async () => {
    mountInField()
    const label = document.querySelector('ark-field-label')!
    label.remove()
    await waitFor(() => expect(screen.queryAllByRole('group', { name: 'Trip dates' })).toHaveLength(0))
    document.querySelector('ark-field')!.prepend(label)
    await waitFor(() => expect(screen.getAllByRole('group', { name: 'Trip dates' })).toHaveLength(2))
  })

  test('a field item label names its own control', async () => {
    mount((root) => {
      root.innerHTML = /* html */ `
        <ark-field>
          <ark-field-label><label>Trip</label></ark-field-label>
          <ark-field-item value="start">
            <ark-field-label><label>Departure</label></ark-field-label>
            <ark-date-input><ark-date-input-segment-group></ark-date-input-segment-group></ark-date-input>
          </ark-field-item>
        </ark-field>`
    })
    await waitFor(() => expect(screen.getByRole('group', { name: 'Departure' })).toBeInTheDocument())
  })
  test('a field item without a label keeps the control label', async () => {
    mount((root) => {
      root.innerHTML = /* html */ `
        <ark-field>
          <ark-field-item value="start">
            <ark-date-input>
              <ark-date-input-label>Departure</ark-date-input-label>
              <ark-date-input-segment-group></ark-date-input-segment-group>
            </ark-date-input>
          </ark-field-item>
        </ark-field>`
    })
    await waitFor(() => expect(screen.getByRole('group', { name: 'Departure' })).toBeInTheDocument())
  })
})
