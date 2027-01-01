import user from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/vue'
import ComponentUnderTest from './drawer.test.vue'

describe('Drawer', () => {
  it('should emit escapeKeyDown', async () => {
    const onEscapeKeyDown = vi.fn()
    render(ComponentUnderTest, { attrs: { onEscapeKeyDown } })

    await waitFor(async () => {
      await user.keyboard('{Escape}')
      expect(onEscapeKeyDown).toHaveBeenCalled()
    })
  })

  it('should stay open when interactOutside is prevented', async () => {
    const onPointerDownOutside = vi.fn()
    const onInteractOutside = vi.fn((event: Event) => event.preventDefault())
    render(ComponentUnderTest, { attrs: { onPointerDownOutside, onInteractOutside } })

    await waitFor(async () => {
      await user.click(screen.getByText('Outside'))
      expect(onInteractOutside).toHaveBeenCalled()
    })
    expect(onPointerDownOutside).toHaveBeenCalled()
    expect(screen.getByRole('dialog')).toBeVisible()
  })
})
