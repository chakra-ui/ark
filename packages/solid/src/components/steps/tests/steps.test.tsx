import { render, screen, waitFor } from '@solidjs/testing-library'
import user from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { Basic } from '../examples/basic.tsx'
import { Controlled } from '../examples/controlled.tsx'
import { RootProvider } from '../examples/root-provider.tsx'
import { Vertical } from '../examples/vertical.tsx'

const part = (name: string) => document.querySelector(`[data-steps-${name}]`)
const tab = (name: string) => screen.getByRole('tab', { name: new RegExp(name) })
const completedText = 'Steps Complete - Thank you for filling out the form!'

describe('Steps', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(() => <Basic />)
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should start on the first step', () => {
    render(() => <Basic />)

    expect(tab('First')).toHaveAttribute('aria-selected', 'true')
    expect(tab('First')).toHaveAttribute('aria-current', 'step')
    expect(tab('Second')).toHaveAttribute('aria-selected', 'false')
    expect(screen.getByText('First - Contact Info')).toBeVisible()
    expect(screen.getByText('Second - Date & Time')).not.toBeVisible()
    expect(screen.getByRole('button', { name: 'Back' })).toBeDisabled()
  })

  it('should move between steps with next and back and report the current step', async () => {
    render(() => <Controlled />)
    const output = screen.getByText(/current step:/)

    await user.click(screen.getByRole('button', { name: 'Next' }))

    await waitFor(() => expect(output).toHaveTextContent('current step: second'))
    expect(tab('Second')).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByText('Second - Date & Time')).toBeVisible()
    expect(screen.getByText('First - Contact Info')).not.toBeVisible()
    expect(tab('First').closest('[data-steps-item]')).toHaveAttribute('data-complete', '')

    await user.click(screen.getByRole('button', { name: 'Back' }))

    await waitFor(() => expect(output).toHaveTextContent('current step: first'))
    expect(screen.getByText('First - Contact Info')).toBeVisible()
  })

  it('should jump to a step when its trigger is clicked', async () => {
    render(() => <Basic />)

    await user.click(tab('Third'))

    await waitFor(() => expect(tab('Third')).toHaveAttribute('aria-selected', 'true'))
    expect(tab('Third').closest('[data-steps-item]')).toHaveAttribute('data-current', '')
    expect(screen.getByText('Third - Select Rooms')).toBeVisible()
  })

  it('should link each tab to its panel', () => {
    render(() => <Basic />)
    const panel = screen.getByRole('tabpanel', { name: /First/ })

    expect(tab('First')).toHaveAttribute('aria-controls', panel.id)
    expect(panel).toHaveTextContent('First - Contact Info')
  })

  it('should show the completed content after the last step', async () => {
    render(() => <Basic />)
    const next = screen.getByRole('button', { name: 'Next' })
    expect(screen.getByText(completedText)).not.toBeVisible()

    for (let i = 0; i < 3; i++) await user.click(next)

    await waitFor(() => expect(screen.getByText(completedText)).toBeVisible())
    expect(next).toBeDisabled()
    expect(part('root')).toHaveAttribute('data-complete', '')
    expect(document.querySelectorAll('[data-steps-indicator][data-complete]')).toHaveLength(3)
  })

  it('should expose the current index through useSteps', async () => {
    render(() => <RootProvider />)
    const output = screen.getByText(/current step:/)
    expect(output).toHaveTextContent('current step: 1')

    await user.click(screen.getByRole('button', { name: 'Next' }))

    await waitFor(() => expect(output).toHaveTextContent('current step: 2'))
    expect(tab('Second')).toHaveAttribute('aria-selected', 'true')
  })

  it('should mark parts with the vertical orientation', () => {
    render(() => <Vertical />)

    expect(part('root')).toHaveAttribute('data-orientation', 'vertical')
    expect(screen.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical')
    expect(tab('First')).toHaveAttribute('data-orientation', 'vertical')
  })
})
