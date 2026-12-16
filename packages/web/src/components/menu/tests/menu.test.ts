import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'
import { MenuModel } from '@zag-js/testing/vitest'

import { createListCollection } from '@ark-ui/web/menu'

import { mount as AsyncFiltering } from '../examples/async-filtering.js'
import { mount as Collection } from '../examples/collection.js'
import { mount as Filtering } from '../examples/filtering.js'
import { mount } from '../../../test-utils.js'

const user = userEvent.setup()

const texts = (elements: Iterable<Element>) => Array.from(elements, (element) => element.textContent?.trim())

test('async filtering loads matching people and assigns the chosen one', async () => {
  const menu = new MenuModel({ element: mount(AsyncFiltering) })
  await menu.clickTrigger()
  await menu.seeContent()
  const trigger = screen.getByRole('button', { name: 'Assign' })
  const input = await screen.findByRole('searchbox', { name: 'Search people' })

  await user.type(input, 'ken')

  expect(await screen.findByText('Searching...')).toBeInTheDocument()
  await waitFor(() => expect(screen.queryByText('Searching...')).not.toBeInTheDocument())
  await waitFor(() => expect(texts(screen.getAllByRole('menuitemradio'))).toEqual(['Ken Thompson']))

  await menu.clickItem('Ken Thompson')

  await waitFor(() => expect(trigger).toHaveTextContent('Ken Thompson'))
})

test('the menu input does not hide items on its own', async () => {
  document.body.innerHTML = /* html */ `
    <ark-menu popup-type="dialog">
      <ark-menu-trigger><button>Actions</button></ark-menu-trigger>
      <ark-menu-positioner>
        <ark-menu-content>
          <ark-menu-input><input aria-label="Search actions" /></ark-menu-input>
          <ark-menu-list>
            <ark-menu-item value="rename">Rename</ark-menu-item>
            <ark-menu-item value="delete">Delete</ark-menu-item>
          </ark-menu-list>
        </ark-menu-content>
      </ark-menu-positioner>
    </ark-menu>`
  const menu = document.querySelector('ark-menu')!
  await menu.ready
  menu.open = true

  await user.type(await screen.findByRole('searchbox', { name: 'Search actions' }), 'zzz')

  expect(texts(screen.getAllByRole('menuitem'))).toEqual(['Rename', 'Delete'])
})

test('filtering with createFilter narrows the items and shows the empty state', async () => {
  const menu = new MenuModel({ element: mount(Filtering) })
  await menu.clickTrigger()
  await menu.seeContent()
  const input = await screen.findByRole('searchbox', { name: 'Filter actions' })

  await user.type(input, 'FILE')

  await waitFor(() => expect(texts(screen.getAllByRole('menuitem'))).toEqual(['New file', 'Open file']))
  expect(screen.getByText('No actions found')).not.toBeVisible()

  await user.clear(input)
  await user.type(input, 'zzz')

  await waitFor(() => expect(screen.getByText('No actions found')).toBeVisible())
  expect(screen.queryAllByRole('menuitem')).toEqual([])
})

const collectionMenu = /* html */ `
  <ark-menu>
    <ark-menu-trigger><button>Options</button></ark-menu-trigger>
    <ark-menu-positioner>
      <ark-menu-content>
        <ark-menu-list></ark-menu-list>
      </ark-menu-content>
    </ark-menu-positioner>
  </ark-menu>`

const options = [
  { value: 'save', label: 'Save', group: 'File' },
  { value: 'grid', label: 'Show grid', group: 'View', type: 'checkbox', checked: true },
  { value: 'name', label: 'Name', group: 'Sort', type: 'radio' },
  { value: 'date', label: 'Date', group: 'Sort', type: 'radio', checked: true },
]

async function openCollectionMenu() {
  document.body.innerHTML = collectionMenu
  const menu = document.querySelector('ark-menu')!
  menu.collection = createListCollection({ items: options, groupBy: (item) => item.group })
  await menu.ready
  menu.open = true
  await screen.findByRole('menuitem', { name: 'Save' })
  return menu
}

test('a collection renders plain, checkbox and radio items from their type', async () => {
  const menu = new MenuModel({ element: await openCollectionMenu() })

  await menu.seeItemIsChecked('Show grid')
  await menu.seeItemIsChecked('Date')
  await menu.dontSeeItemIsChecked('Name')
  expect(document.querySelector('ark-menu-radio-item-group')).toHaveAttribute('value', 'date')
})

test('assigning a new collection reuses the nodes of items that stay', async () => {
  const menu = await openCollectionMenu()
  const grid = screen.getByRole('menuitemcheckbox', { name: 'Show grid' })

  menu.collection = createListCollection({
    items: options.filter((item) => item.value !== 'save'),
    groupBy: (item) => item.group,
  })

  await waitFor(() => expect(screen.queryByRole('menuitem', { name: 'Save' })).not.toBeInTheDocument())
  expect(screen.getByRole('menuitemcheckbox', { name: 'Show grid' })).toBe(grid)
})

test('checked options keep their state while the list is filtered', async () => {
  const menu = new MenuModel({ element: mount(Filtering) })
  await menu.clickTrigger()
  await menu.seeContent()
  const input = await screen.findByRole('searchbox', { name: 'Filter actions' })

  await menu.clickItem('Show sidebar')
  await user.type(input, 'show')

  await menu.seeItemIsChecked('Show sidebar')
  await menu.seeItemIsChecked('Show details')
})

test('a collection navigates its items in the order they render', async () => {
  const menu = new MenuModel({ element: mount(Collection) })
  await menu.clickTrigger()
  await menu.seeItem('New file')
  const rendered = texts(document.querySelectorAll('[role^="menuitem"]'))

  const visited: (string | null)[] = []
  for (const _ of rendered) {
    await menu.pressKey('ArrowDown')
    visited.push(await menu.grabHighlightedItem())
  }

  expect(visited).toEqual(rendered)
})

test('a collection updates checkbox and radio state from its data', async () => {
  const menu = new MenuModel({ element: mount(Collection) })
  await menu.clickTrigger()
  await menu.seeItem('New file')

  await menu.seeItemIsChecked('Show toolbar')
  await menu.seeItemIsChecked('Date modified')

  await menu.clickItem('Show status bar')
  await menu.seeItemIsChecked('Show status bar')

  await menu.clickItem('Name')
  await menu.clickTrigger()
  await menu.seeItemIsChecked('Name')
  await menu.dontSeeItemIsChecked('Date modified')
})

test('Escape closes the menu and focus returns to the trigger', async () => {
  const menu = new MenuModel({ element: mount(Collection), interactionType: 'keyboard' })
  await menu.clickTrigger()
  await menu.seeContent()
  await menu.seeItemIsHighlighted('New file')

  await menu.pressKey('ArrowDown')
  await menu.seeItemIsHighlighted('Open file')

  await menu.pressKey('Escape')
  await menu.dontSeeContent()
  await menu.seeTriggerIsFocused()
})
