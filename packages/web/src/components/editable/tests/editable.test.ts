import { waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'
import { EditableModel } from '@zag-js/testing/vitest'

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

const settle = () => new Promise((resolve) => setTimeout(resolve, 50))

const start = (example: (root: HTMLElement) => void, attributes: Record<string, string>) =>
  mount((container) => {
    example(container)
    const el = container.querySelector('ark-editable')!
    for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, value)
  })

test('the preview is a button and the input stays hidden', async () => {
  const model = new EditableModel({ element: mount(Basic) })

  await waitFor(() => expect(preview()).toHaveAttribute('role', 'button'))
  await model.seePreviewText('Hello World')
  expect(preview()).toHaveAttribute('tabindex', '0')
  await model.dontSeeInput()
})

test('Enter on the focused preview starts editing with the text, and Enter commits', async () => {
  const model = new EditableModel({ element: mount(Basic), interactionType: 'keyboard' })
  const committed = vi.fn()
  editable().addEventListener('commit', (event) => committed(event.detail.text))
  await waitFor(() => expect(preview()).toHaveAttribute('role', 'button'))

  await user.tab()
  await model.seePreviewIsFocused()
  await model.pressKey('Enter')

  await model.seeInput()
  expect(preview()).not.toBeVisible()
  await model.seeInputValue('Hello World')

  await user.clear(input())
  await user.type(input(), 'Ark UI{Enter}')

  await model.dontSeeInput()
  await model.seePreviewText('Ark UI')
  await waitFor(() => expect(committed).toHaveBeenCalledWith('Ark UI'))
})

test('Escape cancels the edit and keeps the previous text', async () => {
  const model = new EditableModel({ element: mount(Basic) })
  const cancelled = vi.fn()
  const committed = vi.fn()
  editable().addEventListener('cancel', cancelled)
  editable().addEventListener('commit', committed)
  await model.clickPreview()
  await model.seeInput()

  await user.clear(input())
  await user.type(input(), 'Discarded')
  await model.pressKey('Escape')

  await model.dontSeeInput()
  await model.seePreviewText('Hello World')
  await model.seePreviewIsFocused()
  await waitFor(() => expect(cancelled).toHaveBeenCalled())
  expect(committed).not.toHaveBeenCalled()
})

test('validate keeps the input open when the text is rejected', async () => {
  const model = new EditableModel({ element: mount(Basic) })
  editable().validate = ({ text }) => text.trim() !== ''
  await model.clickPreview()
  await model.seeInput()

  await user.clear(input())
  await model.pressKey('Enter')
  await settle()

  await model.seeInput()
  expect(preview()).toHaveTextContent('Hello World')
})

test('dblclick activation ignores a single click and starts editing on a double click', async () => {
  const model = new EditableModel({ element: mount(DoubleClick) })
  await waitFor(() => expect(preview()).toHaveAttribute('role', 'button'))

  await model.clickPreview()
  await settle()
  await model.dontSeeInput()

  await model.doubleClickPreview()

  await model.seeInput()
  expect(preview()).not.toBeVisible()
})

test('the edit, commit and cancel methods drive the editing state', async () => {
  const model = new EditableModel({ element: mount(Controls) })
  await waitFor(() => expect(preview()).toHaveAttribute('role', 'button'))
  expect(action('commit')).not.toBeVisible()
  expect(action('cancel')).not.toBeVisible()

  await user.click(action('edit'))

  await model.seeInput()
  expect(action('edit')).not.toBeVisible()
  expect(action('commit')).toBeVisible()

  await user.clear(input())
  await user.type(input(), 'Saved')
  await user.click(action('commit'))

  await waitFor(() => expect(action('edit')).toBeVisible())
  await model.seePreviewText('Saved')

  await user.click(action('edit'))
  await model.seeInput()
  await user.type(input(), ' and dropped')
  await user.click(action('cancel'))

  await model.dontSeeInput()
  expect(action('edit')).toBeVisible()
  await model.seePreviewText('Saved')
})

test('a disabled editable cannot be activated', async () => {
  const model = new EditableModel({ element: start(DoubleClick, { disabled: '' }) })
  await waitFor(() => expect(preview()).toHaveAttribute('data-disabled'))
  expect(preview()).not.toHaveAttribute('tabindex')
  expect(input()).toBeDisabled()

  await user.dblClick(preview())
  await settle()

  await model.dontSeeInput()
  expect(preview()).toBeVisible()
})

test('canEdit returning false shows the text without entering edit mode', async () => {
  const model = new EditableModel({ element: mount(DoubleClick) })
  editable().canEdit = () => false
  await waitFor(() => expect(preview()).toHaveAttribute('data-readonly'))
  expect(preview()).not.toHaveAttribute('role')

  await model.doubleClickPreview()
  await settle()

  await model.dontSeeInput()
  expect(preview()).toHaveTextContent('Double-click to edit')
})

test('the editing-value attribute starts and follows the edit', async () => {
  const model = new EditableModel({ element: mount(Controlled) })
  await waitFor(() => expect(preview()).toHaveAttribute('role', 'button'))

  await user.click(action('start'))

  await model.seeInput()
  expect(action('start')).toBeDisabled()

  await user.type(input(), ' again{Enter}')

  await model.dontSeeInput()
  await model.seePreviewText('Hello World again')
  expect(action('start')).toBeEnabled()
})

test('a field describes the input, and read-only stops editing', async () => {
  const model = new EditableModel({ element: mount(WithField) })
  const field = document.querySelector('ark-field')!
  await waitFor(() => expect(input()).toHaveAccessibleDescription('Click to edit your bio'))

  field.setAttribute('readonly', '')
  await waitFor(() => expect(preview()).toHaveAttribute('data-readonly'))
  await model.clickPreview()
  await settle()
  await model.dontSeeInput()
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
