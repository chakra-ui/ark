import { render, screen, waitFor } from '@testing-library/svelte'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import ToolbarToggleGroup from './tests/toolbar-toggle-group.test.svelte'

const button = (name: string) => screen.getByRole('button', { name })
const press = async (key: string, focused: () => HTMLElement) => {
  await userEvent.keyboard(key)
  await waitFor(() => expect(focused()).toHaveFocus())
}

describe('Toolbar / ToggleGroup', () => {
  it('should move through the toggles with the arrow keys and keep a single tab stop', async () => {
    render(ToolbarToggleGroup)
    await userEvent.tab()
    await waitFor(() => expect(button('Bold')).toHaveFocus())
    await press('{ArrowRight}', () => button('Italic'))
    await press('{ArrowRight}', () => button('Left'))
    await waitFor(() => expect(button('Left')).toHaveAttribute('tabindex', '0'))
    await press('{ArrowRight}', () => button('More'))
    await press('{ArrowRight}', () => button('Bold'))

    expect(screen.getByRole('toolbar').querySelectorAll('button[tabindex="0"]:not([role=dialog] *)')).toHaveLength(1)
  })

  it('should toggle an item wrapped in a toolbar item', async () => {
    render(ToolbarToggleGroup)
    await userEvent.click(button('Left'))
    await waitFor(() => expect(button('Left')).toHaveAttribute('aria-pressed', 'true'))
  })

  it('should follow the disabled state and orientation of the toolbar', async () => {
    render(ToolbarToggleGroup, { props: { disabled: true, orientation: 'vertical' } })
    await waitFor(() => expect(button('Bold')).toHaveAttribute('aria-disabled', 'true'))
    expect(button('Bold')).not.toHaveAttribute('disabled')
    expect(button('Bold')).toHaveAttribute('data-orientation', 'vertical')
  })

  it('should leave a toggle group in a popover out of the toolbar', async () => {
    render(ToolbarToggleGroup)
    await userEvent.click(button('More'))
    await waitFor(() => expect(button('Red')).toBeVisible())
    button('Red').focus()
    await press('{ArrowRight}', () => button('Blue'))
    await press('{ArrowRight}', () => button('Red'))
  })
})
