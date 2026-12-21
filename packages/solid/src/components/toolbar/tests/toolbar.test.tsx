import { render, screen } from '@solidjs/testing-library'
import userEvent from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { Menu } from '../../menu/index.tsx'
import { Toolbar, useToolbar } from '../index.tsx'
import { ComponentUnderTest } from './basic.tsx'

describe('Toolbar', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should render the toolbar role and orientation', () => {
    render(() => <ComponentUnderTest orientation="vertical" />)
    const toolbar = screen.getByRole('toolbar', { name: 'Formatting' })

    expect(toolbar).toHaveAttribute('aria-orientation', 'vertical')
  })

  it('should keep a single tab stop', async () => {
    render(() => <ComponentUnderTest />)
    await userEvent.tab()

    expect(screen.getByRole('button', { name: 'Bold' })).toHaveFocus()
    expect(screen.getByRole('button', { name: 'Italic' })).toHaveAttribute('tabindex', '-1')
    expect(screen.getByRole('link', { name: 'Help' })).toHaveAttribute('tabindex', '-1')
  })

  it('should move focus with arrow keys and keep disabled items focusable', async () => {
    render(() => <ComponentUnderTest />)
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')

    const italic = screen.getByRole('button', { name: 'Italic' })
    expect(italic).toHaveFocus()
    expect(italic).toHaveAttribute('aria-disabled', 'true')

    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByRole('textbox', { name: 'Font size' })).toHaveFocus()

    await userEvent.keyboard('{End}')
    expect(screen.getByRole('textbox', { name: 'Font size' })).toHaveFocus()

    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByRole('link', { name: 'Help' })).toHaveFocus()

    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveFocus()

    await userEvent.keyboard('{End}')
    expect(screen.getByRole('link', { name: 'Help' })).toHaveFocus()
  })

  it('should not loop focus when loopFocus is false', async () => {
    render(() => <ComponentUnderTest loopFocus={false} />)
    await userEvent.tab()
    await userEvent.keyboard('{ArrowLeft}')

    expect(screen.getByRole('button', { name: 'Bold' })).toHaveFocus()
  })

  it('should render the separator and group', () => {
    render(() => <ComponentUnderTest />)

    expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical')
    expect(screen.getByRole('group', { name: 'Text style' })).toBeInTheDocument()
  })

  it('should leave the id of a composed component alone', () => {
    render(() => (
      <Toolbar.Root aria-label="Formatting">
        <Menu.Root ids={{ trigger: 'insert-trigger' }}>
          <Toolbar.Item value="insert" render={(props) => <Menu.Trigger {...props()}>Insert</Menu.Trigger>} />
        </Menu.Root>
      </Toolbar.Root>
    ))

    expect(screen.getByRole('button', { name: 'Insert' })).toHaveAttribute('id', 'insert-trigger')
  })

  it('should focus an item by value', async () => {
    const FocusShortcut = () => {
      const toolbar = useToolbar()
      return (
        <>
          <button type="button" onClick={() => toolbar().focus('size')}>
            Jump to font size
          </button>
          <Toolbar.RootProvider value={toolbar} aria-label="Formatting">
            <Toolbar.Item value="bold">Bold</Toolbar.Item>
            <Toolbar.Input value="size" aria-label="Font size" />
          </Toolbar.RootProvider>
        </>
      )
    }
    render(() => <FocusShortcut />)

    await userEvent.click(screen.getByRole('button', { name: 'Jump to font size' }))
    expect(screen.getByRole('textbox', { name: 'Font size' })).toHaveFocus()
  })
})
