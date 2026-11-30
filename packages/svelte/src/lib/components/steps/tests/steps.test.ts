import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import BasicExample from '../examples/basic.svelte'
import ControlledExample from '../examples/controlled.svelte'
import VerticalExample from '../examples/vertical.svelte'
import ComponentUnderTest from './steps.test.svelte'

const firstStep = () => screen.getByText('First - Contact Info')

describe('Steps', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(BasicExample)

    expect(await axe(container)).toHaveNoViolations()
  })

  it('should move between steps with next and back and write back bind:value', async () => {
    render(ControlledExample)
    const output = screen.getByText(/current step/)
    expect(firstStep()).toBeVisible()

    await user.click(screen.getByRole('button', { name: 'Next' }))

    await waitFor(() => expect(output).toHaveTextContent('current step: second'))
    expect(screen.getByRole('tab', { name: 'Second' })).toHaveAttribute('aria-selected', 'true')
    await waitFor(() => expect(screen.getByText('Second - Date & Time')).toBeVisible())
    expect(firstStep()).not.toBeVisible()

    await user.click(screen.getByRole('button', { name: 'Back' }))

    await waitFor(() => expect(output).toHaveTextContent('current step: first'))
    await waitFor(() => expect(firstStep()).toBeVisible())
  })

  it('should jump to a step when its trigger is clicked', async () => {
    render(BasicExample)
    const third = screen.getByRole('tab', { name: 'Third' })

    await user.click(third)

    await waitFor(() => expect(third).toHaveAttribute('aria-selected', 'true'))
    expect(third.closest('[data-steps-item]')).toHaveAttribute('data-current', '')
    await waitFor(() => expect(screen.getByText('Third - Select Rooms')).toBeVisible())
  })

  it('should show the completed content after the last step', async () => {
    const { container } = render(BasicExample)
    const next = screen.getByRole('button', { name: 'Next' })
    const completed = screen.getByText('Steps Complete - Thank you for filling out the form!')
    expect(completed).not.toBeVisible()

    for (let i = 0; i < 3; i++) await user.click(next)

    await waitFor(() => expect(completed).toBeVisible())
    expect(next).toBeDisabled()
    expect(container.querySelector('[data-steps-root]')).toHaveAttribute('data-complete', '')
    expect(container.querySelectorAll('[data-steps-indicator][data-complete]')).toHaveLength(3)
  })

  it('should mark its parts with the vertical orientation', () => {
    const { container } = render(VerticalExample)

    expect(container.querySelector('[data-steps-root]')).toHaveAttribute('data-orientation', 'vertical')
    expect(screen.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical')
    expect(screen.getByRole('tab', { name: 'First' })).toHaveAttribute('data-orientation', 'vertical')
  })

  it('should start from defaultValue', () => {
    render(ComponentUnderTest, { props: { defaultValue: 'second' } })

    expect(screen.getByRole('tab', { name: 'Second' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByText('Second - Date & Time')).toBeVisible()
  })

  it('should invoke onValueChange and onComplete', async () => {
    const onValueChange = vi.fn()
    const onComplete = vi.fn()
    render(ComponentUnderTest, { props: { onValueChange, onComplete } })

    await user.click(screen.getByRole('button', { name: 'Next' }))
    expect(onValueChange).toHaveBeenLastCalledWith(expect.objectContaining({ value: 'second' }))
    expect(onComplete).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Next' }))
    await user.click(screen.getByRole('button', { name: 'Next' }))
    await waitFor(() => expect(onComplete).toHaveBeenCalledTimes(1))
  })

  it('should disable unreached steps when linear', async () => {
    render(ComponentUnderTest, { props: { linear: true } })
    const third = screen.getByRole('tab', { name: 'Third' })

    expect(third).toBeDisabled()
    await user.click(third)
    expect(screen.getByRole('tab', { name: 'First' })).toHaveAttribute('aria-selected', 'true')

    await user.click(screen.getByRole('button', { name: 'Next' }))
    await waitFor(() => expect(screen.getByRole('tab', { name: 'Second' })).toHaveAttribute('aria-current', 'step'))
    expect(third).toBeDisabled()
  })
})
