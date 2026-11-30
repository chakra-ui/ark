import user from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/vue'
import AutofocusExample from '../examples/autofocus.vue'
import BasicExample from '../examples/basic.vue'
import InitialFocusExample from '../examples/initial-focus.vue'
import ComponentUnderTest from './focus-trap.test.vue'

describe('FocusTrap', () => {
  it('should focus the first field and keep Tab inside once started', async () => {
    render(BasicExample)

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
    render(BasicExample)

    await user.click(screen.getByRole('button', { name: 'Start Trap' }))
    await waitFor(() => expect(screen.getByPlaceholderText('input')).toHaveFocus())
    await user.click(screen.getByRole('button', { name: 'End Trap' }))
    expect(screen.getByRole('button', { name: 'End Trap' })).toHaveFocus()

    await user.tab()
    expect(screen.getByPlaceholderText('input')).not.toHaveFocus()
    expect(document.body).toHaveFocus()
  })

  it('should focus the initialFocus element', async () => {
    render(InitialFocusExample)

    await user.click(screen.getByRole('button', { name: 'Start Trap' }))

    await waitFor(() => expect(screen.getByPlaceholderText('Second input (initial focus)')).toHaveFocus())
  })

  it('should focus an autofocus field', async () => {
    render(AutofocusExample)

    await user.click(screen.getByRole('button', { name: 'Start Trap' }))

    await waitFor(() => expect(screen.getByPlaceholderText('Autofocused input')).toHaveFocus())
  })

  it('should return focus to setReturnFocus when the trap is removed', async () => {
    render(AutofocusExample)
    const toggle = screen.getByRole('button', { name: 'Start Trap' })

    await user.click(toggle)
    await waitFor(() => expect(screen.getByPlaceholderText('Autofocused input')).toHaveFocus())

    await user.click(screen.getAllByRole('button', { name: 'End Trap' })[1])
    await waitFor(() => expect(toggle).toHaveFocus())
    expect(screen.queryByPlaceholderText('Autofocused input')).not.toBeInTheDocument()
  })

  it('should emit activate and deactivate', async () => {
    const { emitted } = render(ComponentUnderTest)

    await user.click(screen.getByRole('button', { name: 'Outside' }))
    await waitFor(() => expect(emitted('activate')).toHaveLength(1))
    expect(emitted('deactivate')).toBeUndefined()

    await user.click(screen.getByRole('button', { name: 'Release' }))
    await waitFor(() => expect(emitted('deactivate')).toHaveLength(1))
  })

  it('should return focus to the previously focused element when the trap ends', async () => {
    render(ComponentUnderTest)
    const outside = screen.getByRole('button', { name: 'Outside' })

    await user.click(outside)
    await waitFor(() => expect(screen.getByRole('button', { name: 'Inside' })).toHaveFocus())

    await user.click(screen.getByRole('button', { name: 'Release' }))
    await waitFor(() => expect(outside).toHaveFocus())
  })
})
