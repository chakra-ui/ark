import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import ContextExample from '../examples/context.svelte'
import BindableComponentUnderTest from './toggle-bindable.test.svelte'
import ComponentUnderTest from './toggle.test.svelte'

describe('Toggle', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(ComponentUnderTest)

    expect(await axe(container)).toHaveNoViolations()
  })

  it('should press and release on click and report each change', async () => {
    const onPressedChange = vi.fn()
    render(ComponentUnderTest, { props: { onPressedChange } })
    const button = screen.getByRole('button', { name: 'Bold' })
    expect(button).toHaveAttribute('aria-pressed', 'false')

    await user.click(button)
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'true'))
    expect(button).toHaveAttribute('data-pressed', '')

    await user.click(button)
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'false'))
    expect(button).not.toHaveAttribute('data-pressed')
    expect(onPressedChange.mock.calls).toEqual([[{ pressed: true }], [{ pressed: false }]])
  })

  it('should start from defaultPressed', () => {
    render(ComponentUnderTest, { props: { defaultPressed: true } })

    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('should follow and write back bind:pressed', async () => {
    render(BindableComponentUnderTest)
    const button = screen.getByRole('button', { name: 'Favorite' })
    expect(button).toHaveAttribute('aria-pressed', 'false')

    await user.click(screen.getByText('set pressed'))
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'true'))

    await user.click(button)
    await waitFor(() => expect(screen.getByTestId('pressed')).toHaveTextContent('false'))
    expect(button).toHaveAttribute('aria-pressed', 'false')
  })

  it('should disable the button and ignore clicks when disabled', async () => {
    const onPressedChange = vi.fn()
    render(ComponentUnderTest, { props: { disabled: true, onPressedChange } })
    const button = screen.getByRole('button', { name: 'Bold' })

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('data-disabled', '')

    await user.click(button)
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(onPressedChange).not.toHaveBeenCalled()
  })

  it('should swap the indicator fallback for the pressed content', async () => {
    render(ComponentUnderTest)
    expect(screen.getByText('Off')).toBeInTheDocument()
    expect(screen.queryByText('On')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Bold' }))

    await waitFor(() => expect(screen.getByText('On')).toBeInTheDocument())
    expect(screen.queryByText('Off')).not.toBeInTheDocument()
  })

  it('should expose the pressed state through the context', async () => {
    render(ContextExample)
    expect(screen.getByRole('button')).toHaveTextContent('Off')

    await user.click(screen.getByRole('button'))

    await waitFor(() => expect(screen.getByRole('button')).toHaveTextContent('On'))
  })
})
