import { waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'

import { mount as Basic } from '../examples/basic.js'
import { mount as Controlled } from '../examples/controlled.js'
import { mount as Controls } from '../examples/controls.js'
import { mount as DoubleClick } from '../examples/double-click.js'
import { mount as Textarea } from '../examples/textarea.js'
import { mount as WithField } from '../examples/with-field.js'
import { mount } from '../../../test-utils.js'

const user = userEvent.setup()

const editable = () => document.querySelector('ark-editable')!

const preview = () => document.querySelector<HTMLElement>('ark-editable-preview')!

const input = () => document.querySelector<HTMLInputElement>('ark-editable-input input')!

const action = (name: string) => document.querySelector<HTMLButtonElement>(`[data-action=${name}]`)!

const editing = () => waitFor(() => expect(input()).toBeVisible())

const settle = () => new Promise((resolve) => setTimeout(resolve, 50))

const start = (example: (root: HTMLElement) => void, attributes: Record<string, string>) =>
  mount((container) => {
    example(container)
    const el = container.querySelector('ark-editable')!
    for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, value)
  })

test('the preview is a button and the input stays hidden', async () => {
  mount(Basic)

  await waitFor(() => expect(preview()).toHaveAttribute('role', 'button'))
  expect(preview()).toHaveTextContent('Hello World')
  expect(preview()).toHaveAttribute('tabindex', '0')
  expect(input()).not.toBeVisible()
})

test('Enter on the focused preview starts editing with the text, and Enter commits', async () => {
  mount(Basic)
  const committed = vi.fn()
  editable().addEventListener('commit', (event) => committed(event.detail.text))
  await waitFor(() => expect(preview()).toHaveAttribute('role', 'button'))

  await user.tab()
  expect(preview()).toHaveFocus()
  await user.keyboard('{Enter}')

  await editing()
  expect(preview()).not.toBeVisible()
  expect(input()).toHaveValue('Hello World')

  await user.clear(input())
  await user.type(input(), 'Ark UI{Enter}')

  await waitFor(() => expect(input()).not.toBeVisible())
  expect(preview()).toHaveTextContent(/^Ark UI$/)
  expect(committed).toHaveBeenCalledWith('Ark UI')
})

test('Escape cancels the edit and keeps the previous text', async () => {
  mount(Basic)
  const cancelled = vi.fn()
  const committed = vi.fn()
  editable().addEventListener('cancel', cancelled)
  editable().addEventListener('commit', committed)
  await waitFor(() => expect(preview()).toHaveAttribute('role', 'button'))
  await user.click(preview())
  await editing()

  await user.clear(input())
  await user.type(input(), 'Discarded{Escape}')

  await waitFor(() => expect(input()).not.toBeVisible())
  expect(preview()).toHaveTextContent(/^Hello World$/)
  expect(cancelled).toHaveBeenCalled()
  expect(committed).not.toHaveBeenCalled()
})

test('validate keeps the input open when the text is rejected', async () => {
  mount(Basic)
  editable().validate = ({ text }) => text.trim() !== ''
  await waitFor(() => expect(preview()).toHaveAttribute('role', 'button'))
  await user.click(preview())
  await editing()

  await user.clear(input())
  await user.type(input(), '{Enter}')
  await settle()

  expect(input()).toBeVisible()
  expect(preview()).toHaveTextContent('Hello World')
})

test('dblclick activation ignores a single click and starts editing on a double click', async () => {
  mount(DoubleClick)
  await waitFor(() => expect(preview()).toHaveAttribute('role', 'button'))

  await user.click(preview())
  await settle()
  expect(input()).not.toBeVisible()

  await user.dblClick(preview())

  await editing()
  expect(preview()).not.toBeVisible()
})

test('the edit, commit and cancel methods drive the editing state', async () => {
  mount(Controls)
  await waitFor(() => expect(preview()).toHaveAttribute('role', 'button'))
  expect(action('commit')).not.toBeVisible()
  expect(action('cancel')).not.toBeVisible()

  await user.click(action('edit'))

  await editing()
  expect(action('edit')).not.toBeVisible()
  expect(action('commit')).toBeVisible()

  await user.clear(input())
  await user.type(input(), 'Saved')
  await user.click(action('commit'))

  await waitFor(() => expect(action('edit')).toBeVisible())
  expect(preview()).toHaveTextContent(/^Saved$/)

  await user.click(action('edit'))
  await editing()
  await user.type(input(), ' and dropped')
  await user.click(action('cancel'))

  await waitFor(() => expect(input()).not.toBeVisible())
  expect(action('edit')).toBeVisible()
  expect(preview()).toHaveTextContent(/^Saved$/)
})

test('a disabled editable cannot be activated', async () => {
  start(DoubleClick, { disabled: '' })
  await waitFor(() => expect(preview()).toHaveAttribute('data-disabled'))
  expect(preview()).not.toHaveAttribute('tabindex')
  expect(input()).toBeDisabled()

  await user.dblClick(preview())
  await settle()

  expect(input()).not.toBeVisible()
  expect(preview()).toBeVisible()
})

test('canEdit returning false shows the text without entering edit mode', async () => {
  mount(DoubleClick)
  editable().canEdit = () => false
  await waitFor(() => expect(preview()).toHaveAttribute('data-readonly'))
  expect(preview()).not.toHaveAttribute('role')

  await user.dblClick(preview())
  await settle()

  expect(input()).not.toBeVisible()
  expect(preview()).toHaveTextContent('Double-click to edit')
})

test('the editing-value attribute starts and follows the edit', async () => {
  mount(Controlled)
  await waitFor(() => expect(preview()).toHaveAttribute('role', 'button'))

  await user.click(action('start'))

  await editing()
  expect(action('start')).toBeDisabled()

  await user.type(input(), ' again{Enter}')

  await waitFor(() => expect(input()).not.toBeVisible())
  expect(preview()).toHaveTextContent('Hello World again')
  expect(action('start')).toBeEnabled()
})

test('a field describes the input, and read-only stops editing', async () => {
  mount(WithField)
  const field = document.querySelector('ark-field')!
  await waitFor(() => expect(input()).toHaveAccessibleDescription('Click to edit your bio'))

  field.setAttribute('readonly', '')
  await waitFor(() => expect(preview()).toHaveAttribute('data-readonly'))
  await user.click(preview())
  await settle()
  expect(input()).not.toBeVisible()
})

test('Enter in a textarea editable adds a line instead of committing', async () => {
  mount(Textarea)
  const textarea = document.querySelector('ark-editable-input textarea')!
  const span = document.querySelector('ark-editable-preview span')!
  await waitFor(() => expect(span).toHaveAttribute('role', 'button'))

  await user.dblClick(span)
  await waitFor(() => expect(textarea).toBeVisible())

  await user.type(textarea, '{Enter}')
  await settle()

  expect(textarea).toBeVisible()
  expect((textarea as HTMLTextAreaElement).value.endsWith('\n')).toBe(true)
})
