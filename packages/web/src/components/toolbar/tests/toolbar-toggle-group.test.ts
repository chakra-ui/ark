import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'

import '@ark-ui/web/popover'
import '@ark-ui/web/toggle-group'
import '@ark-ui/web/toolbar'

import { mount } from '../../../test-utils.js'

const toggle = (value: string, label: string) =>
  `<ark-toggle-group-item value="${value}"><button>${label}</button></ark-toggle-group-item>`

const ToolbarToggleGroup =
  (attributes = '') =>
  (root: HTMLElement) => {
    root.innerHTML = /* html */ `
      <ark-toolbar aria-label="Formatting" ${attributes}>
        <ark-toggle-group multiple>${toggle('bold', 'Bold')}${toggle('italic', 'Italic')}</ark-toggle-group>
        <ark-toggle-group roving-focus="false">
          <ark-toolbar-item value="align-left">${toggle('left', 'Left')}</ark-toolbar-item>
        </ark-toggle-group>
        <ark-popover>
          <ark-toolbar-item value="more"><ark-popover-trigger><button>More</button></ark-popover-trigger></ark-toolbar-item>
          <ark-popover-positioner>
            <ark-popover-content>
              <ark-toggle-group>${toggle('red', 'Red')}${toggle('blue', 'Blue')}</ark-toggle-group>
            </ark-popover-content>
          </ark-popover-positioner>
        </ark-popover>
      </ark-toolbar>`
  }

const button = (name: string) => screen.getByRole('button', { name })
const press = async (key: string, focused: () => HTMLElement) => {
  await userEvent.keyboard(key)
  await waitFor(() => expect(focused()).toHaveFocus())
}

describe('Toolbar / ToggleGroup', () => {
  it('should move through the toggles with the arrow keys and keep a single tab stop', async () => {
    mount(ToolbarToggleGroup())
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
    mount(ToolbarToggleGroup())
    await userEvent.click(button('Left'))
    await waitFor(() => expect(button('Left')).toHaveAttribute('aria-pressed', 'true'))
  })

  it('should follow the disabled state and orientation of the toolbar', async () => {
    mount(ToolbarToggleGroup('disabled orientation="vertical"'))
    await waitFor(() => expect(button('Bold')).toHaveAttribute('aria-disabled', 'true'))
    expect(button('Bold')).not.toHaveAttribute('disabled')
    expect(button('Bold')).toHaveAttribute('data-orientation', 'vertical')
  })

  it('should leave a toggle group in a popover out of the toolbar', async () => {
    mount(ToolbarToggleGroup())
    await userEvent.click(button('More'))
    await waitFor(() => expect(button('Red')).toBeVisible())
    button('Red').focus()
    await press('{ArrowRight}', () => button('Blue'))
    await press('{ArrowRight}', () => button('Red'))
  })
})
