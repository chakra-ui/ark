import user from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/vue'
import { axe } from 'vitest-axe'
import ContextExample from '../examples/context.vue'
import ComponentUnderTest from './toggle.test.vue'
import VModelComponentUnderTest from './toggle-v-model.test.vue'

describe('Toggle', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(ComponentUnderTest)

    expect(await axe(container)).toHaveNoViolations()
  })

  it('should press and release on click and emit each change', async () => {
    const { emitted } = render(ComponentUnderTest)
    const button = screen.getByRole('button', { name: 'Bold' })
    expect(button).toHaveAttribute('aria-pressed', 'false')

    await user.click(button)
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'true'))
    expect(button).toHaveAttribute('data-pressed', '')

    await user.click(button)
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'false'))
    expect(button).not.toHaveAttribute('data-pressed')
    expect(emitted('pressedChange')).toEqual([[{ pressed: true }], [{ pressed: false }]])
  })

  it('should start from defaultPressed', () => {
    render(ComponentUnderTest, { props: { defaultPressed: true } })

    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('should only change through the pressed prop when controlled', async () => {
    const { emitted, rerender } = render(ComponentUnderTest, { props: { pressed: false } })
    const button = screen.getByRole('button', { name: 'Bold' })

    await user.click(button)
    expect(emitted('pressedChange')).toEqual([[{ pressed: true }]])
    expect(button).toHaveAttribute('aria-pressed', 'false')

    await rerender({ pressed: true })
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'true'))
  })

  it('should follow and write back v-model:pressed', async () => {
    render(VModelComponentUnderTest)
    const button = screen.getByRole('button', { name: 'Favorite' })
    expect(button).toHaveAttribute('aria-pressed', 'false')

    await user.click(screen.getByText('set pressed'))
    await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'true'))

    await user.click(button)
    await waitFor(() => expect(screen.getByTestId('pressed')).toHaveTextContent('false'))
    expect(button).toHaveAttribute('aria-pressed', 'false')
  })

  it('should disable the button and ignore clicks when disabled', async () => {
    const { emitted } = render(ComponentUnderTest, { props: { disabled: true } })
    const button = screen.getByRole('button', { name: 'Bold' })

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('data-disabled', '')

    await user.click(button)
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(emitted('pressedChange')).toBeUndefined()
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
