import { render, screen, waitFor } from '@solidjs/testing-library'
import user from '@testing-library/user-event'
import { createSignal, flush } from 'solid-js'
import { axe } from 'vitest-axe'
import { Fade } from '../examples/fade.tsx'
import { ComponentUnderTest } from './basic.tsx'

const root = () => document.querySelector('[data-swap-root]')
const indicator = (type: 'on' | 'off') => document.querySelector(`[data-swap-indicator][data-type="${type}"]`)

describe('Swap', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should show the off indicator first', () => {
    render(() => <Fade />)

    expect(root()).toHaveAttribute('data-swap', 'off')
    expect(indicator('off')).toBeVisible()
    expect(indicator('on')).not.toBeVisible()
  })

  it('should switch indicators when swap toggles', async () => {
    render(() => <Fade />)
    const button = screen.getByRole('button')

    await user.click(button)

    await waitFor(() => expect(root()).toHaveAttribute('data-swap', 'on'))
    await waitFor(() => expect(indicator('on')).toBeVisible())
    expect(indicator('on')).toHaveAttribute('data-state', 'open')
    await waitFor(() => expect(indicator('off')).not.toBeVisible())

    await user.click(button)

    await waitFor(() => expect(root()).toHaveAttribute('data-swap', 'off'))
    await waitFor(() => expect(indicator('off')).toBeVisible())
    await waitFor(() => expect(indicator('on')).not.toBeVisible())
  })

  it('should show the on indicator when swap starts on', () => {
    render(() => <ComponentUnderTest swap />)

    expect(root()).toHaveAttribute('data-swap', 'on')
    expect(screen.getByText('On')).toBeVisible()
    expect(screen.getByText('Off')).not.toBeVisible()
  })

  it('should not mount the hidden indicator with lazyMount', () => {
    render(() => <ComponentUnderTest lazyMount />)

    expect(screen.getByText('Off')).toBeVisible()
    expect(screen.queryByText('On')).not.toBeInTheDocument()
  })

  it('should unmount an indicator when it exits with unmountOnExit', async () => {
    const [swap, setSwap] = createSignal(false)
    render(() => <ComponentUnderTest unmountOnExit swap={swap()} />)
    expect(screen.getByText('Off')).toBeVisible()

    setSwap(true)
    flush()

    await waitFor(() => expect(screen.getByText('On')).toBeVisible())
    await waitFor(() => expect(screen.queryByText('Off')).not.toBeInTheDocument())

    setSwap(false)
    flush()

    await waitFor(() => expect(screen.getByText('Off')).toBeVisible())
    await waitFor(() => expect(screen.queryByText('On')).not.toBeInTheDocument())
  })
})
