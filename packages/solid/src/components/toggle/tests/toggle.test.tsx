import { render, screen, waitFor } from '@solidjs/testing-library'
import user from '@testing-library/user-event'
import { createSignal, flush } from 'solid-js'
import { axe } from 'vitest-axe'
import { Context } from '../examples/context.tsx'
import { Controlled } from '../examples/controlled.tsx'
import { ComponentUnderTest } from './basic.tsx'

describe('Toggle', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should press and release on click and report each change', async () => {
    const onPressedChange = vi.fn()
    render(() => <ComponentUnderTest onPressedChange={onPressedChange} />)
    const button = screen.getByRole('button', { name: 'Bold' })
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(button).not.toHaveAttribute('data-pressed')

    await user.click(button)
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'true'))
    expect(button).toHaveAttribute('data-pressed', '')

    await user.click(button)
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'false'))
    expect(onPressedChange.mock.calls).toEqual([[{ pressed: true }], [{ pressed: false }]])
  })

  it('should start pressed with defaultPressed', () => {
    render(() => <ComponentUnderTest defaultPressed />)

    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('should only change through the pressed prop when controlled', async () => {
    const onPressedChange = vi.fn()
    const [pressed, setPressed] = createSignal(false)
    render(() => <ComponentUnderTest pressed={pressed()} onPressedChange={onPressedChange} />)
    const button = screen.getByRole('button', { name: 'Bold' })

    await user.click(button)
    await waitFor(() => expect(onPressedChange).toHaveBeenCalledWith({ pressed: true }))
    expect(button).toHaveAttribute('aria-pressed', 'false')

    setPressed(true)
    flush()
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'true'))

    setPressed(false)
    flush()
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'false'))
  })

  it('should follow state when controlled through onPressedChange', async () => {
    render(() => <Controlled />)
    const button = screen.getByRole('button')

    await user.click(button)
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'true'))

    await user.click(button)
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'false'))
  })

  it('should disable the button when disabled', async () => {
    const onPressedChange = vi.fn()
    render(() => <ComponentUnderTest disabled onPressedChange={onPressedChange} />)
    const button = screen.getByRole('button', { name: 'Bold' })

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('data-disabled', '')
    expect(button).toHaveAttribute('aria-pressed', 'false')

    await user.click(button)
    expect(onPressedChange).not.toHaveBeenCalled()
    expect(button).toHaveAttribute('aria-pressed', 'false')
  })

  it('should swap the indicator fallback for the pressed content', async () => {
    render(() => <ComponentUnderTest />)
    const indicator = screen.getByText('Off')
    expect(indicator).not.toHaveAttribute('data-pressed')
    expect(screen.queryByText('On')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Bold' }))

    await waitFor(() => expect(indicator).toHaveTextContent('On'))
    expect(indicator).toHaveAttribute('data-pressed', '')
    expect(screen.queryByText('Off')).not.toBeInTheDocument()
  })

  it('should expose the pressed state through context', async () => {
    render(() => <Context />)
    expect(screen.getByText('Off')).toBeInTheDocument()

    await user.click(screen.getByRole('button'))

    await waitFor(() => expect(screen.getByText('On')).toBeInTheDocument())
    expect(screen.queryByText('Off')).not.toBeInTheDocument()
  })
})
