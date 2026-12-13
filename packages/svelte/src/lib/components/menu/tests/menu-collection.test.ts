import { render } from '@testing-library/svelte'
import { MenuModel } from '@zag-js/testing/vitest'
import { describe, expect, it } from 'vitest'
import Collection from '../examples/collection.svelte'

describe('Menu / Collection', () => {
  it('navigates the items in the order they render', async () => {
    const { container } = render(Collection)
    const menu = new MenuModel({ element: container })
    await menu.clickTrigger()
    await menu.seeItem('New file')
    const rendered = Array.from(document.querySelectorAll('[role^="menuitem"]'), (item) => item.textContent?.trim())

    const visited: (string | null | undefined)[] = []
    for (const _ of rendered) {
      await menu.pressKey('ArrowDown')
      visited.push(await menu.grabHighlightedItem())
    }

    expect(visited).toEqual(rendered)
  })

  it('renders checkbox and radio items from the item type and updates their state', async () => {
    const { container } = render(Collection)
    const menu = new MenuModel({ element: container })
    await menu.clickTrigger()
    await menu.seeItem('New file')

    await menu.seeItemIsChecked('Show toolbar')
    await menu.seeItemIsChecked('Date modified')

    await menu.clickItem('Show status bar')
    await menu.seeItemIsChecked('Show status bar')

    await menu.clickItem('Name')
    await menu.clickTrigger()
    await menu.seeItemIsChecked('Name')
  })
})
