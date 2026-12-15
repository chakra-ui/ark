import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'
import { SelectModel } from '@zag-js/testing/vitest'

import { mount as Basic } from '../examples/basic.js'
import { mount as CustomObject } from '../examples/custom-object.js'
import { mount as ShadowRoot } from '../examples/shadow-root.js'
import { mount as Virtualized } from '../examples/virtualized.js'
import { mount as WithTabs } from '../examples/with-tabs.js'
import { mount } from '../../../test-utils.js'
import { createListCollection } from '@ark-ui/web/select'

const user = userEvent.setup()

const texts = (elements: Iterable<Element>) => Array.from(elements, (element) => element.textContent?.trim())

const items = () => document.querySelectorAll('ark-select-item')

const item = (value: string) => document.querySelector(`ark-select-item[data-value="${value}"]`)

const valueText = () => document.querySelector('ark-select-value-text')

test('an item chosen with the keyboard is shown and selected in the native select', async () => {
  const select = new SelectModel({ element: mount(Basic), label: 'Framework', interactionType: 'keyboard' })
  await select.focusTrigger()

  await select.pressKey('ArrowDown')

  await select.seeContent()
  await select.seeListIsFocused()

  await select.pressKey('ArrowUp')

  await select.seeItemIsHighlighted('Solid')

  await select.pressKey('Enter')

  await select.dontSeeContent()
  await select.seeValueText('Solid')
  const nativeSelection = document.querySelector<HTMLSelectElement>('ark-select select')!.selectedOptions[0]?.text
  expect(nativeSelection).toBeTruthy()
  expect(valueText()!.textContent).toBe(nativeSelection)
})

test('should select an item with the keyboard', async () => {
  const select = new SelectModel({ element: mount(Basic), label: 'Framework', interactionType: 'keyboard' })

  await select.selectOption('React')
  await select.dontSeeContent()
  await select.seeValueText('React')
  await select.seeTriggerIsFocused()
})

test('should not select a disabled item', async () => {
  const select = new SelectModel({ element: mount(Basic), label: 'Framework' })

  await select.clickTrigger()
  await select.seeItemIsDisabled('Svelte')
  await select.clickItem('Svelte')
  await select.dontSeeItemIsSelected('Svelte')
})

test('a select inside a shadow root opens and closes on selection', async () => {
  const shadowRoot = mount(ShadowRoot).firstElementChild!.shadowRoot!
  const select = new SelectModel({ element: shadowRoot as unknown as HTMLElement, label: 'Framework' })

  await select.clickTrigger()
  await select.seeContent()

  await select.clickItem('React')

  await select.dontSeeContent()
  await select.seeValueText('React')
})

test('object items show their label and submit their key', async () => {
  const select = new SelectModel({ element: mount(CustomObject), label: 'Assignee' })
  await select.clickTrigger()
  await waitFor(() => expect(screen.getAllByRole('group')).toHaveLength(2))
  await select.seeItemIsDisabled('Alan Turing')

  await select.clickItem('Katherine Johnson')

  await select.seeValueText('Katherine Johnson')
  expect(screen.getByTestId('selection')).toHaveTextContent('Katherine Johnson works in Research')

  await user.click(screen.getByRole('button', { name: 'Submit' }))

  await waitFor(() => expect(document.querySelector('output')).toHaveTextContent('Submitted: katherine'))
})

test('items and groups render from the collection property without a template', async () => {
  mount((root) => {
    root.innerHTML = /* html */ `
      <form>
        <ark-select name="fruit">
          <ark-select-trigger><button type="button">Open</button></ark-select-trigger>
          <ark-select-positioner>
            <ark-select-content><ark-select-list></ark-select-list></ark-select-content>
          </ark-select-positioner>
        </ark-select>
      </form>`
  })
  const select = document.querySelector('ark-select')!

  select.collection = createListCollection({
    items: [
      { id: 'a', name: 'Apple', kind: 'Fruit' },
      { id: 'c', name: 'Carrot', kind: 'Vegetable' },
    ],
    itemToValue: (item) => item.id,
    itemToString: (item) => item.name,
    groupBy: (item) => item.kind,
  })

  await waitFor(() => expect(texts(items())).toEqual(['Apple', 'Carrot']))
  expect(document.querySelectorAll('ark-select-item-group')).toHaveLength(2)
  expect(texts(document.querySelectorAll('ark-select-item-group-label'))).toEqual(['Fruit', 'Vegetable'])
  expect(items()[0]).toHaveAttribute('value', 'a')
  await waitFor(() => expect(items()[1]).toHaveAttribute('aria-posinset', '2'))
  expect(items()[1]).toHaveAttribute('aria-setsize', '2')

  await new SelectModel({ element: select }).selectOption('Carrot')

  await waitFor(() => expect(new FormData(document.querySelector('form')!).get('fruit')).toBe('c'))

  select.collection = createListCollection({ items: ['Kiwi', 'Lime', 'Mango'] })

  await waitFor(() => expect(texts(items())).toEqual(['Kiwi', 'Lime', 'Mango']))
  expect(document.querySelectorAll('ark-select-item-group')).toHaveLength(0)
  await waitFor(() =>
    expect(texts(document.querySelectorAll('ark-select select option'))).toEqual(['Kiwi', 'Lime', 'Mango']),
  )
})

test('a collection property renders through the template and clearing it brings back the JSON items', async () => {
  mount((root) => {
    root.innerHTML = /* html */ `
      <ark-select>
        <script type="application/json">["Fallback"]</script>
        <ark-select-list>
          <template><ark-select-item><ark-select-item-text></ark-select-item-text></ark-select-item></template>
        </ark-select-list>
      </ark-select>`
  })
  const select = document.querySelector('ark-select')!
  await waitFor(() => expect(items()).toHaveLength(1))

  select.collection = createListCollection({ items: ['React', 'Solid'] })

  await waitFor(() => expect(texts(items())).toEqual(['React', 'Solid']))

  select.collection = createListCollection<string>({ items: [] })

  await waitFor(() => expect(items()).toHaveLength(0))

  select.collection = undefined

  await waitFor(() => expect(texts(items())).toEqual(['Fallback']))
})

test('End reaches and selects an item that is not rendered in a virtualized list', async () => {
  const select = new SelectModel({ element: mount(Virtualized), interactionType: 'keyboard' })
  const listbox = await screen.findByRole('listbox', { hidden: true })
  expect(listbox.localName).toBe('ark-list-virtualizer')
  await select.focusTrigger()
  await select.pressKey('ArrowDown')
  await select.seeListIsFocused()

  await select.pressKey('End')

  await waitFor(() => expect(item('item-5000')).toHaveAttribute('data-highlighted', ''))
  expect(item('item-5000')).toHaveAttribute('role', 'option')
  expect(item('item-5000')).toHaveAttribute('aria-posinset', '5000')
  expect(item('item-5000')).toHaveAttribute('aria-setsize', '5000')
  expect(items().length).toBeLessThan(100)

  await select.pressKey('Enter')

  await select.seeValueText('Item 5000')
})

test('with a hidden input part the value is submitted without a native select', async () => {
  mount((root) => {
    root.innerHTML = /* html */ `
      <form>
        <ark-select name="fruit" multiple default-value="apple,pear">
          <ark-select-list>
            <ark-select-item value="apple"><ark-select-item-text>Apple</ark-select-item-text></ark-select-item>
            <ark-select-item value="pear"><ark-select-item-text>Pear</ark-select-item-text></ark-select-item>
          </ark-select-list>
          <ark-select-hidden-input></ark-select-hidden-input>
        </ark-select>
      </form>`
  })
  const submitted = () => new FormData(document.querySelector('form')!).getAll('fruit')
  await waitFor(() => expect(submitted()).toEqual(['apple', 'pear']))
  expect(document.querySelector('ark-select select')).toBeNull()

  document.querySelector('ark-select')!.value = ['pear']

  await waitFor(() => expect(submitted()).toEqual(['pear']))
})

test('switching tabs inside the content swaps the items', async () => {
  const select = new SelectModel({ element: mount(WithTabs) })
  await select.clickTrigger()
  await waitFor(() => expect(texts(screen.getAllByRole('option'))).toContain('develop'))

  await user.click(screen.getByRole('tab', { name: 'Tags' }))
  await waitFor(() => expect(texts(screen.getAllByRole('option'))).toContain('v5.36.1'))
  await select.clickItem('v5.36.1')

  await waitFor(() => expect(document.querySelector('ark-select-trigger button')).toHaveTextContent('v5.36.1'))
  expect(document.querySelector('ark-select')!.value).toEqual(['v5.36.1'])
})
