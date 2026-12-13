import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'
import { ComboboxModel } from '@zag-js/testing/vitest'

import { mount as AsyncSearch } from '../examples/async-search.js'
import { mount as Basic } from '../examples/basic.js'
import { mount as Grouping } from '../examples/grouping.js'
import { mount as RehydrateValue } from '../examples/rehydrate-value.js'
import { mount as TextareaMention } from '../examples/textarea-mention.js'
import { mount as Virtualized } from '../examples/virtualized.js'
import { mount } from '../../../test-utils.js'
import { createListCollection } from '@ark-ui/web/combobox'

const user = userEvent.setup()

const texts = (elements: Iterable<Element>) => Array.from(elements, (element) => element.textContent?.trim())

const items = () => document.querySelectorAll('ark-combobox-item')

const item = (value: string) => document.querySelector(`ark-combobox-item[data-value="${value}"]`)

const findInput = () =>
  waitFor(() => {
    const input = screen.getByRole('combobox')
    expect(input).toBeInstanceOf(HTMLInputElement)
    return input as HTMLInputElement
  })

const fill = async (input: HTMLElement, text: string) => {
  await user.clear(input)
  await user.type(input, text)
}

test('an item chosen with a pointer fills the input and closes the list', async () => {
  const combobox = new ComboboxModel({ element: mount(Basic), label: 'Favorite Fruit' })

  await combobox.clickTrigger()
  await combobox.seeContent()
  await combobox.clickItem('Banana')

  await combobox.seeInputValue('Banana')
  await combobox.dontSeeContent()
  await combobox.clickTrigger()
  await combobox.seeItemIsChecked('Banana')
})

test('an item chosen with the keyboard fills the input', async () => {
  const combobox = new ComboboxModel({ element: mount(Basic), label: 'Favorite Fruit', interactionType: 'keyboard' })

  await combobox.focusInput()
  await combobox.pressKey('ArrowDown')
  await combobox.seeContent()
  await combobox.pressKey('ArrowDown')
  await combobox.seeItemIsHighlighted('Banana')
  await combobox.seeHighlightedItemIsActiveDescendant()

  await combobox.pressKey('Enter')
  await combobox.seeInputValue('Banana')
  await combobox.dontSeeContent()
})

test('typing filters the items and Escape closes the list', async () => {
  const combobox = new ComboboxModel({ element: mount(Basic), label: 'Favorite Fruit', interactionType: 'keyboard' })

  await combobox.focusInput()
  await combobox.typeInInput('an')
  await combobox.seeContent()
  await combobox.seeItems(['Banana', 'Orange', 'Mango'])

  await combobox.pressKey('Escape')
  await combobox.dontSeeContent()
})

test('a group disappears when filtering leaves it empty', async () => {
  const combobox = new ComboboxModel({ element: mount(Grouping), label: 'Favorite Fruit' })
  await combobox.clickInput()
  await combobox.pressKey('ArrowDown')
  await combobox.seeContent()
  await waitFor(() => expect(screen.getAllByRole('group')).toHaveLength(2))

  await combobox.typeInInput('carrot')
  await combobox.seeItems(['Carrot'])

  await waitFor(() => expect(screen.queryByRole('group', { name: 'Fruits' })).not.toBeInTheDocument())
  expect(screen.getByRole('group', { name: 'Vegetables' })).toBeVisible()
})

test('the list is marked busy while results are loading', async () => {
  const model = new ComboboxModel({ element: mount(AsyncSearch), label: 'Movie' })
  const combobox = document.querySelector('ark-combobox')!
  await model.dontSeeListIsBusy()

  await fill(document.querySelector('ark-combobox input')!, 'nolan')

  await waitFor(() => expect(combobox).toHaveAttribute('loading'))
  await model.seeListIsBusy()
  await model.seeItems(['Inception', 'The Dark Knight', 'Interstellar'])
  await waitFor(() => expect(combobox).not.toHaveAttribute('loading'))
  await model.dontSeeListIsBusy()
})

test('items render from the collection property and update when it is replaced', async () => {
  mount((root) => {
    root.innerHTML = /* html */ `
      <ark-combobox>
        <ark-combobox-input><input /></ark-combobox-input>
        <ark-combobox-positioner>
          <ark-combobox-content><ark-combobox-list></ark-combobox-list></ark-combobox-content>
        </ark-combobox-positioner>
      </ark-combobox>`
  })
  const combobox = document.querySelector('ark-combobox')!

  combobox.collection = createListCollection({ items: ['Apple', 'Banana'] })

  await waitFor(() => expect(texts(items())).toEqual(['Apple', 'Banana']))
  expect(items()[0]).toHaveAttribute('value', 'Apple')

  combobox.collection = createListCollection({ items: ['Cherry'] })

  await waitFor(() => expect(texts(items())).toEqual(['Cherry']))
})

test('arrow keys and filtering reach items that are not rendered in a virtualized list', async () => {
  const combobox = new ComboboxModel({ element: mount(Virtualized), label: 'Item', interactionType: 'keyboard' })

  await combobox.focusInput()
  await combobox.pressKey('ArrowUp')

  await combobox.seeItemIsHighlighted('Item 5000')
  expect(item('item-5000')).toHaveAttribute('role', 'option')
  expect(item('item-5000')).toHaveAttribute('aria-posinset', '5000')
  expect(item('item-5000')).toHaveAttribute('aria-setsize', '5000')
  expect(items().length).toBeLessThan(100)

  await fill(document.querySelector('ark-combobox input')!, 'Item 42')

  await waitFor(() => expect(items()[0]).toHaveTextContent('Item 42'))
  expect(items()[0]).toHaveAttribute('aria-setsize', '111')
}, 15_000)

test('typing @ in the textarea suggests people and inserts the chosen mention', async () => {
  mount(TextareaMention)
  const textarea = await waitFor(() => {
    const textarea = screen.getByRole('combobox')
    expect(textarea).toBeInstanceOf(HTMLTextAreaElement)
    return textarea as HTMLTextAreaElement
  })

  await user.type(textarea, 'Hi')
  expect(document.querySelector('ark-combobox')!.open).toBe(false)

  await user.type(textarea, ' @gr')

  await waitFor(() => expect(texts(screen.getAllByRole('option'))).toEqual(['Grace Hopper']))
  await user.keyboard('{Enter}')

  await waitFor(() => expect(textarea).toHaveValue('Hi @Grace Hopper '))
  expect(document.querySelector('ark-combobox')!.open).toBe(false)
})

test('syncSelectedItems fills the input from a preset value once its item loads', async () => {
  mount((root) => {
    root.innerHTML = /* html */ `
      <ark-combobox default-value="banana">
        <ark-combobox-input><input /></ark-combobox-input>
        <ark-combobox-positioner>
          <ark-combobox-content><ark-combobox-list></ark-combobox-list></ark-combobox-content>
        </ark-combobox-positioner>
      </ark-combobox>`
  })
  const combobox = document.querySelector('ark-combobox')!
  const input = await findInput()
  await combobox.ready
  expect(input).toHaveValue('')

  combobox.collection = createListCollection({
    items: [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana' },
    ],
  })
  await waitFor(() => expect(texts(items())).toEqual(['Apple', 'Banana']))
  expect(input).toHaveValue('')

  combobox.syncSelectedItems()

  await waitFor(() => expect(input).toHaveValue('Banana'))
  expect(combobox.value).toEqual(['banana'])
  expect(item('banana')).toHaveAttribute('data-state', 'checked')
})

test('a preset value is shown in the input once the fetched items include it', async () => {
  const people = [
    { name: 'Luke Skywalker', height: '172', mass: '77' },
    { name: 'C-3PO', height: '167', mass: '75' },
  ]
  const fetch = vi.fn(async (url: string) => {
    const search = new URL(url).searchParams.get('search') ?? ''
    return { json: async () => ({ results: people.filter((person) => person.name.includes(search)) }) }
  })
  vi.stubGlobal('fetch', fetch)
  try {
    const combobox = new ComboboxModel({ element: mount(RehydrateValue) })

    await combobox.seeInputValue('C-3PO')
    await waitFor(() =>
      expect(fetch).toHaveBeenLastCalledWith(expect.stringContaining('search=C-3PO'), expect.anything()),
    )

    await combobox.clickInput()
    await combobox.pressKey('ArrowDown')
    await combobox.seeItemIsChecked(/^C-3PO/)
    expect(item('C-3PO')).toHaveTextContent('C-3PO - 167cm / 75kg')
  } finally {
    vi.unstubAllGlobals()
  }
})
