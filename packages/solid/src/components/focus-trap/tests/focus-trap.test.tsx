import { render, screen, waitFor } from '@solidjs/testing-library'
import user from '@testing-library/user-event'
import { createSignal, flush } from 'solid-js'
import { axe } from 'vitest-axe'
import { Autofocus } from '../examples/autofocus.tsx'
import { Basic } from '../examples/basic.tsx'
import { InitialFocus } from '../examples/initial-focus.tsx'
import { ComponentUnderTest } from './basic.tsx'

describe('FocusTrap', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(() => <Basic />)
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should focus the first field and keep Tab inside once started', async () => {
    render(() => <Basic />)

    await user.click(screen.getByRole('button', { name: 'Start Trap' }))
    await waitFor(() => expect(screen.getByPlaceholderText('input')).toHaveFocus())

    await user.tab()
    expect(screen.getByPlaceholderText('textarea')).toHaveFocus()
    await user.tab()
    expect(screen.getByRole('button', { name: 'End Trap' })).toHaveFocus()
    await user.tab()
    expect(screen.getByPlaceholderText('input')).toHaveFocus()
    await user.tab({ shift: true })
    expect(screen.getByRole('button', { name: 'End Trap' })).toHaveFocus()
  })

  it('should let focus leave once the trap ends', async () => {
    render(() => <Basic />)

    await user.click(screen.getByRole('button', { name: 'Start Trap' }))
    await waitFor(() => expect(screen.getByPlaceholderText('input')).toHaveFocus())

    await user.click(screen.getByRole('button', { name: 'End Trap' }))
    await user.tab()

    await waitFor(() => expect(document.body).toHaveFocus())
  })

  it('should focus the initialFocus element', async () => {
    render(() => <InitialFocus />)

    await user.click(screen.getByRole('button', { name: 'Start Trap' }))

    await waitFor(() => expect(screen.getByPlaceholderText('Second input (initial focus)')).toHaveFocus())
  })

  it('should focus an autofocus field and return focus to setReturnFocus when removed', async () => {
    render(() => <Autofocus />)
    const toggle = screen.getByRole('button', { name: 'Start Trap' })

    await user.click(toggle)
    await waitFor(() => expect(screen.getByPlaceholderText('Autofocused input')).toHaveFocus())

    await user.click(screen.getAllByRole('button', { name: 'End Trap' })[1])

    await waitFor(() => expect(toggle).toHaveFocus())
    expect(screen.queryByPlaceholderText('Autofocused input')).not.toBeInTheDocument()
  })

  it('should call onActivate and onDeactivate', async () => {
    const onActivate = vi.fn()
    const onDeactivate = vi.fn()
    const [disabled, setDisabled] = createSignal(true)
    render(() => <ComponentUnderTest disabled={disabled()} onActivate={onActivate} onDeactivate={onDeactivate} />)
    expect(onActivate).not.toHaveBeenCalled()

    setDisabled(false)
    flush()
    await waitFor(() => expect(onActivate).toHaveBeenCalledTimes(1))

    setDisabled(true)
    flush()
    await waitFor(() => expect(onDeactivate).toHaveBeenCalledTimes(1))
    expect(onActivate).toHaveBeenCalledTimes(1)
  })

  it('should return focus to the previously focused element when the trap ends', async () => {
    const [disabled, setDisabled] = createSignal(true)
    render(() => <ComponentUnderTest disabled={disabled()} />)
    const outside = screen.getByRole('button', { name: 'Outside' })

    outside.focus()
    setDisabled(false)
    flush()
    await waitFor(() => expect(screen.getByRole('button', { name: 'Inside' })).toHaveFocus())

    setDisabled(true)
    flush()
    await waitFor(() => expect(outside).toHaveFocus())
  })
})
