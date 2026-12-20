import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'

import { createTreeCollection } from '@ark-ui/web/cascade-select'
import { mount as AllowParentSelection } from '../examples/allow-parent-selection.js'
import { mount as Basic } from '../examples/basic.js'
import { mount as Controlled } from '../examples/controlled.js'
import { mount as LazyMount } from '../examples/lazy-mount.js'
import { mount as Multiple } from '../examples/multiple.js'
import { mount as WithField } from '../examples/with-field.js'
import { mount } from '../../../test-utils.js'

const user = userEvent.setup()

const trigger = () => screen.getByRole('combobox', { name: 'Location' })

const item = (value: string) =>
  document.querySelector<HTMLElementTagNameMap['ark-cascade-select-item']>(`ark-cascade-select-item[value="${value}"]`)!

const lists = () => document.querySelectorAll('ark-cascade-select-list')

const hiddenInput = () => document.querySelector<HTMLInputElement>('ark-cascade-select > input')!

afterEach(() => {
  document.body.innerHTML = ''
})

test('renders one panel per open level', async () => {
  mount(Basic)
  await user.click(trigger())
  await waitFor(() => expect(item('americas')).toBeVisible())
  expect(lists()).toHaveLength(1)

  await user.click(item('americas'))
  await waitFor(() => expect(lists()).toHaveLength(2))
  expect(item('us')).toBeVisible()

  await user.click(item('us'))
  await waitFor(() => expect(lists()).toHaveLength(3))
  expect(item('new-york')).toBeVisible()
})

test('selects a leaf and syncs the value text and hidden input', async () => {
  mount(Basic)
  await user.click(trigger())
  await user.click(item('europe'))
  await user.click(item('france'))
  await user.click(item('paris'))

  await waitFor(() => expect(trigger()).toHaveTextContent('Europe / France / Paris'))
  expect(hiddenInput()).toHaveAttribute('name', 'location')
  expect(hiddenInput()).toHaveValue('europe,france,paris')
})

test('selects a leaf with the keyboard', async () => {
  mount(Basic)
  trigger().focus()
  await user.keyboard('[ArrowDown]')
  await waitFor(() => expect(item('americas')).toHaveAttribute('data-highlighted'))

  await user.keyboard('[ArrowRight]')
  await waitFor(() => expect(item('us')).toHaveAttribute('data-highlighted'))
  await user.keyboard('[ArrowRight]')
  await waitFor(() => expect(item('new-york')).toHaveAttribute('data-highlighted'))

  await user.keyboard('[Enter]')
  await waitFor(() => expect(trigger()).toHaveTextContent('Americas / United States / New York'))
})

test('shows a value set through the attribute and follows valuechange', async () => {
  mount(Controlled)
  expect(trigger()).toHaveTextContent('Europe / France / Paris')

  await user.click(trigger())
  await user.click(item('americas'))
  await user.click(item('canada'))
  await user.click(item('ontario'))

  await waitFor(() => expect(trigger()).toHaveTextContent('Americas / Canada / Ontario'))
  expect(document.querySelector('output')).toHaveTextContent('[["americas","canada","ontario"]]')
})

test('clears the value with the clear trigger', async () => {
  mount(Controlled)

  await user.click(screen.getByRole('button', { name: 'Clear value' }))
  await waitFor(() => expect(trigger()).toHaveTextContent('Select a location'))
})

test('selects several leaves when multiple', async () => {
  mount(Multiple)
  await user.click(trigger())
  await user.click(item('americas'))
  await user.click(item('us'))
  await user.click(item('new-york'))
  await user.click(item('california'))

  await waitFor(() => expect(trigger()).toHaveTextContent('New York, California'))
  expect(item('california').state?.selected).toBe(true)
})

test('selects a branch when allow-parent-selection is set', async () => {
  mount(AllowParentSelection)
  await user.click(trigger())
  await user.click(item('europe'))

  await waitFor(() => expect(trigger()).toHaveTextContent('Europe'))
})

test('renders panels from an assigned collection', async () => {
  mount(Basic)
  const cascadeSelect = document.querySelector('ark-cascade-select')!
  cascadeSelect.collection = createTreeCollection({
    rootNode: {
      value: '',
      label: '',
      children: [{ value: 'asia', label: 'Asia', children: [{ value: 'japan', label: 'Japan' }] }],
    },
  })

  await user.click(trigger())
  await waitFor(() => expect(item('asia')).toBeVisible())
  expect(item('americas')).toBeNull()

  await user.click(item('asia'))
  await waitFor(() => expect(item('japan')).toBeVisible())
})

test('takes its label and description from the field', async () => {
  mount(WithField)
  await waitFor(() => expect(trigger()).toHaveAccessibleDescription('Additional Info'))
  expect(document.querySelector('ark-cascade-select-label')).toHaveAttribute('for', hiddenInput().id)
})

test('dispatches valuechange with the selected path', async () => {
  mount(Basic)
  const onValueChange = vi.fn()
  document
    .querySelector('ark-cascade-select')!
    .addEventListener('valuechange', (event) => onValueChange(event.detail.value))

  await user.click(trigger())
  await user.click(item('americas'))
  await user.click(item('canada'))
  await user.click(item('quebec'))

  await waitFor(() => expect(onValueChange).toHaveBeenCalledWith([['americas', 'canada', 'quebec']]))
})

test('renders panels when the content is added after the root started', async () => {
  mount(Basic)
  const positioner = document.querySelector('ark-cascade-select-positioner')!
  const content = positioner.querySelector('ark-cascade-select-content')!
  content.remove()
  await new Promise((resolve) => setTimeout(resolve))
  positioner.append(content)

  await user.click(trigger())
  await waitFor(() => expect(item('americas')).toBeVisible())
  await user.click(item('americas'))
  await waitFor(() => expect(lists()).toHaveLength(2))
})

test('renders lazily mounted panels from the authored list and removes them on close', async () => {
  mount(LazyMount)
  expect(lists()).toHaveLength(0)

  await user.click(trigger())
  await waitFor(() => expect(item('americas')).toBeVisible())
  expect(lists()).toHaveLength(1)
  expect(item('americas').className).toBe(lists()[0].querySelector('template')?.content.firstElementChild?.className)

  await user.click(item('americas'))
  await waitFor(() => expect(lists()).toHaveLength(2))

  await user.keyboard('[Escape]')
  await waitFor(() => expect(lists()).toHaveLength(0))

  await user.click(trigger())
  await waitFor(() => expect(lists()).toHaveLength(1))
})

test('replaces an item whose branch state changes with a new collection', async () => {
  mount(Basic)
  const cascadeSelect = document.querySelector('ark-cascade-select')!
  await user.click(trigger())
  await waitFor(() => expect(item('americas')).toBeVisible())

  cascadeSelect.collection = createTreeCollection({
    rootNode: { value: '', label: '', children: [{ value: 'americas', label: 'Americas' }] },
  })

  await waitFor(() => expect(document.querySelectorAll('ark-cascade-select-item[index-path="0"]')).toHaveLength(1))
  expect(item('americas')).not.toHaveAttribute('data-branch')
})

test('treats an empty value attribute as no selection', async () => {
  mount(Controlled)
  document.querySelector('ark-cascade-select')!.setAttribute('value', '')
  await waitFor(() => expect(trigger()).toHaveTextContent('Select a location'))
})

test('opens below the start of the trigger by default', async () => {
  mount(Basic)
  await user.click(trigger())
  await waitFor(() => expect(trigger()).toHaveAttribute('data-placement', 'bottom-start'))
})
