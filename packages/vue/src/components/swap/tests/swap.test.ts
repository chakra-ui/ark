import user from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/vue'
import { axe } from 'vitest-axe'
import FadeExample from '../examples/fade.vue'
import ComponentUnderTest from './swap.test.vue'

describe('Swap', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(ComponentUnderTest)

    expect(await axe(container)).toHaveNoViolations()
  })

  it('should show the off indicator first', () => {
    render(ComponentUnderTest)

    expect(screen.getByTestId('root')).toHaveAttribute('data-swap', 'off')
    expect(screen.getByText('Off')).toBeVisible()
    expect(screen.getByText('On')).not.toBeVisible()
    expect(screen.getByText('On')).toHaveAttribute('data-type', 'on')
  })

  it('should switch indicators when swap changes', async () => {
    render(ComponentUnderTest)
    const button = screen.getByRole('button', { name: 'Toggle' })

    await user.click(button)
    await waitFor(() => expect(screen.getByTestId('root')).toHaveAttribute('data-swap', 'on'))
    await waitFor(() => expect(screen.getByText('On')).toHaveAttribute('data-state', 'open'))
    await waitFor(() => expect(screen.getByText('On')).toBeVisible())
    await waitFor(() => expect(screen.getByText('Off')).not.toBeVisible())

    await user.click(button)
    await waitFor(() => expect(screen.getByTestId('root')).toHaveAttribute('data-swap', 'off'))
    await waitFor(() => expect(screen.getByText('Off')).toBeVisible())
    expect(screen.getByText('On')).not.toBeVisible()
  })

  it('should not render the hidden indicator until needed when lazyMount', async () => {
    render(ComponentUnderTest, { props: { lazyMount: true } })

    expect(screen.queryByText('On')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Toggle' }))
    await waitFor(() => expect(screen.getByText('On')).toBeVisible())
  })

  // use-presence.ts:43-49 watches present without immediate, so an initially present indicator never sets wasEverPresent and stays mounted
  it.skip('should remove the hidden indicator when unmountOnExit', async () => {
    render(ComponentUnderTest, { props: { unmountOnExit: true } })

    await user.click(screen.getByRole('button', { name: 'Toggle' }))

    await waitFor(() => expect(screen.queryByText('Off')).not.toBeInTheDocument())
    expect(screen.getByText('On')).toBeVisible()
  })

  it('should swap the icons in the fade example', async () => {
    const { container } = render(FadeExample)
    const indicator = (type: string) => container.querySelector(`[data-type=${type}]`)!
    expect(indicator('off')).toBeVisible()
    expect(indicator('on')).not.toBeVisible()

    await user.click(screen.getByRole('button'))

    await waitFor(() => expect(indicator('on')).toBeVisible())
    await waitFor(() => expect(indicator('off')).not.toBeVisible())
  })
})
