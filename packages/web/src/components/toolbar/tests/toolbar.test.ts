import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'

import { mount as Basic } from '../examples/basic.js'
import { mount as Groups } from '../examples/groups.js'
import { mount as Vertical } from '../examples/vertical.js'
import { mount as WithMenu } from '../examples/with-menu.js'
import { mount as WithToggleGroup } from '../examples/with-toggle-group.js'
import { mount } from '../../../test-utils.js'

const user = userEvent.setup()

const settle = () => new Promise((resolve) => setTimeout(resolve, 50))

test('renders a labelled toolbar with one tab stop', async () => {
  mount(Basic)
  const toolbar = await screen.findByRole('toolbar', { name: 'Formatting' })
  await settle()

  const focusable = [toolbar, ...toolbar.querySelectorAll<HTMLElement>('button, a')]
  const stops = focusable.filter((el) => el.tabIndex === 0)
  expect(stops).toHaveLength(1)
})

test('arrow keys move focus and loop', async () => {
  mount(Basic)
  await screen.findByRole('toolbar')
  await settle()

  await user.tab()
  expect(screen.getByRole('button', { name: 'Bold' })).toHaveFocus()

  await user.keyboard('{ArrowRight}')
  expect(screen.getByRole('button', { name: 'Italic' })).toHaveFocus()

  await user.keyboard('{End}')
  expect(screen.getByRole('button', { name: /Insert link/ })).toHaveFocus()

  await user.keyboard('{ArrowRight}')
  expect(screen.getByRole('button', { name: 'Bold' })).toHaveFocus()
})

test('a vertical toolbar moves with up and down arrows', async () => {
  mount(Vertical)
  const toolbar = await screen.findByRole('toolbar', { name: 'Drawing tools' })
  await settle()

  expect(toolbar).toHaveAttribute('aria-orientation', 'vertical')
  await user.tab()
  await user.keyboard('{ArrowDown}')
  expect(screen.getByRole('button', { name: 'Pen' })).toHaveFocus()
})

test('groups, separators and links get their roles', async () => {
  mount(Groups)
  await screen.findByRole('toolbar')
  await settle()

  expect(screen.getByRole('group', { name: 'History' })).toBeInTheDocument()
  expect(screen.getAllByRole('separator')[0]).toHaveAttribute('aria-orientation', 'vertical')
  expect(screen.getByRole('link', { name: 'Shortcuts' })).toHaveAttribute('tabindex', '-1')
})

test('a disabled item stays focusable', async () => {
  mount(Groups)
  await screen.findByRole('toolbar')
  await settle()

  await user.tab()
  await user.keyboard('{ArrowRight}')

  const redo = screen.getByRole('button', { name: 'Redo' })
  expect(redo).toHaveFocus()
  expect(redo).toHaveAttribute('aria-disabled', 'true')
})

test('toggle group items join the toolbar', async () => {
  mount(WithToggleGroup)
  await screen.findByRole('toolbar')
  await settle()

  await user.tab()
  await user.keyboard('{ArrowRight}{ArrowRight}')
  expect(screen.getByRole('button', { name: 'Align left' })).toHaveFocus()

  await user.keyboard('{ArrowRight}{Enter}')
  await waitFor(() => expect(document.querySelector('p')).toHaveAttribute('data-align', 'center'))
})

test('a composed menu trigger keeps its own id', async () => {
  mount(WithMenu)
  await screen.findByRole('toolbar')
  await settle()

  expect(screen.getByRole('button', { name: /Insert/ }).id).toMatch(/:trigger$/)
})

test('focuses an item by value', async () => {
  mount(Basic)
  const toolbar = document.querySelector('ark-toolbar')!
  await toolbar.ready

  toolbar.api!.focus('italic')
  expect(screen.getByRole('button', { name: 'Italic' })).toHaveFocus()
})
