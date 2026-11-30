import { screen } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'

import { createListCollection, createListSelection } from '@ark-ui/web/collection'
import { mount as Basic } from '../examples/list-selection/basic.js'
import { mount as Multiple } from '../examples/list-selection/multiple.js'
import { mount as Range } from '../examples/list-selection/range.js'
import { mount } from '../../../test-utils.js'

const user = userEvent.setup()

const items = [
  { label: 'React', value: 'react' },
  { label: 'Vue', value: 'vue' },
  { label: 'Angular', value: 'angular' },
  { label: 'Svelte', value: 'svelte' },
]

afterEach(() => {
  document.body.innerHTML = ''
})

describe('createListSelection', () => {
  test('defaults to single, deselectable selection seeded from initialSelectedValues', () => {
    const collection = createListCollection({ items })
    const selection = createListSelection({ collection, initialSelectedValues: ['vue'] })

    expect(selection.selectedValues).toEqual(['vue'])
    selection.select('angular')
    expect(selection.selectedValues).toEqual(['angular'])
    selection.select('angular')
    expect(selection.isEmpty).toBe(true)
  })

  test('multiple mode supports toggle, extend, replace and the derived values', () => {
    const collection = createListCollection({ items })
    const selection = createListSelection({ collection, selectionMode: 'multiple' })

    selection.toggle('svelte')
    selection.toggle('vue')
    expect(selection.firstSelectedValue).toBe('vue')
    expect(selection.lastSelectedValue).toBe('svelte')
    expect(selection.isSomeSelected()).toBe(true)
    expect(selection.isAllSelected()).toBe(false)

    selection.replace('react')
    selection.extend('react', 'angular')
    expect(selection.selectedValues).toEqual(['react', 'vue', 'angular'])

    selection.setSelectedValues(collection.getValues())
    expect(selection.isAllSelected()).toBe(true)

    selection.deselect('vue')
    expect(selection.isSelected('vue')).toBe(false)

    selection.clear()
    expect(selection.isEmpty).toBe(true)
  })

  test('deselectable false keeps the last value selected', () => {
    const collection = createListCollection({ items })
    const selection = createListSelection({ collection, deselectable: false, initialSelectedValues: ['react'] })

    selection.select('react')
    selection.clear()
    expect(selection.selectedValues).toEqual(['react'])
  })

  test('subscribers hear changes only, and stop after unsubscribing', () => {
    const collection = createListCollection({ items })
    const selection = createListSelection({ collection })
    const listener = vi.fn()
    const unsubscribe = selection.subscribe(listener)

    selection.select('react')
    expect(listener).toHaveBeenCalledTimes(1)
    expect(listener).toHaveBeenCalledWith(selection)

    selection.replace('react')
    expect(listener).toHaveBeenCalledTimes(1)

    unsubscribe()
    selection.select('vue')
    expect(listener).toHaveBeenCalledTimes(1)
  })

  test('resetSelection clears to empty, not to the initial values', () => {
    const collection = createListCollection({ items })
    const selection = createListSelection({ collection, initialSelectedValues: ['vue'] })

    selection.resetSelection()
    expect(selection.selectedValues).toEqual([])
  })

  test('setCollection resets only when resetOnCollectionChange is set and the items changed', () => {
    const collection = createListCollection({ items })
    const keep = createListSelection({ collection, initialSelectedValues: ['vue'] })
    const reset = createListSelection({ collection, initialSelectedValues: ['vue'], resetOnCollectionChange: true })

    reset.setCollection(createListCollection({ items }))
    expect(reset.selectedValues).toEqual(['vue'])

    const next = createListCollection({ items: items.slice(1) })
    keep.setCollection(next)
    reset.setCollection(next)
    expect(keep.selectedValues).toEqual(['vue'])
    expect(keep.collection).toBe(next)
    expect(reset.selectedValues).toEqual([])
  })

  test('setCollection notifies subscribers even when the selection stays the same', () => {
    const selection = createListSelection({ collection: createListCollection({ items }) })
    const listener = vi.fn()
    selection.subscribe(listener)

    selection.setCollection(createListCollection({ items: items.slice(1) }))

    expect(listener).toHaveBeenCalledTimes(1)
    expect(selection.collection.size).toBe(items.length - 1)
  })
})

describe('examples', () => {
  test('basic: selecting a checkbox replaces the single selection', async () => {
    mount(Basic)
    expect(screen.getByText('Selected: None')).toBeTruthy()

    await user.click(screen.getByLabelText('React'))
    await user.click(screen.getByLabelText('Vue'))

    expect(screen.getByText('Selected: vue')).toBeTruthy()
    expect((screen.getByLabelText('React') as HTMLInputElement).checked).toBe(false)
    expect((screen.getByLabelText('Vue') as HTMLInputElement).checked).toBe(true)
    expect(screen.getByText('Vue').closest('label')!.hasAttribute('data-selected')).toBe(true)
  })

  test('multiple: select all toggles every item and the count', async () => {
    mount(Multiple)
    expect(screen.getByText('0 of 5 selected')).toBeTruthy()

    await user.click(screen.getByLabelText('Vue'))
    await user.click(screen.getByLabelText('Solid'))
    expect(screen.getByText('2 of 5 selected')).toBeTruthy()

    await user.click(screen.getByRole('button', { name: 'Select all' }))
    expect(screen.getByText('5 of 5 selected')).toBeTruthy()

    await user.click(screen.getByRole('button', { name: 'Deselect all' }))
    expect(screen.getByText('0 of 5 selected')).toBeTruthy()
  })

  test('range: click replaces, shift extends, ctrl toggles', async () => {
    mount(Range)

    await user.click(screen.getByText('Vue'))
    expect(screen.getByText('Selected: vue')).toBeTruthy()

    await user.keyboard('{Shift>}')
    await user.click(screen.getByText('Svelte'))
    await user.keyboard('{/Shift}')
    expect(screen.getByText('Selected: vue, angular, svelte')).toBeTruthy()

    await user.keyboard('{Control>}')
    await user.click(screen.getByText('Angular'))
    await user.keyboard('{/Control}')
    expect(screen.getByText('Selected: vue, svelte')).toBeTruthy()
    expect((screen.getByLabelText('Angular') as HTMLInputElement).checked).toBe(false)

    await user.click(screen.getByLabelText('React'))
    expect(screen.getByText('Selected: react')).toBeTruthy()
    expect((screen.getByLabelText('React') as HTMLInputElement).checked).toBe(true)
  })
})
