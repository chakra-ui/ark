import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { MenuModel } from '@zag-js/testing/vitest'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import ComponentUnderTest from './menu-filter.test.svelte'

const openMenu = async (menu: MenuModel) => {
  await menu.clickTrigger()
  await menu.seeContent()
  const input = screen.getByRole('searchbox', { name: 'Filter actions' })
  await waitFor(() => expect(input).toHaveFocus())
  return input
}

const getHighlighted = () => document.querySelector<HTMLElement>('[role^="menuitem"][data-highlighted]') ?? undefined

describe('Menu / Filtering', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(ComponentUnderTest)
    await openMenu(new MenuModel({ element: container }))
    expect(await axe(container)).toHaveNoViolations()
  })

  it('should render a dialog that holds the search box and a menu list', async () => {
    const { container } = render(ComponentUnderTest)
    const menu = new MenuModel({ element: container })
    const input = await openMenu(menu)

    const list = screen.getByRole('menu')
    expect(screen.getByRole('dialog')).toContainElement(input)
    expect(input).toHaveAttribute('aria-controls', list.id)
    expect(list).toHaveAccessibleName('Actions')
    expect(screen.getByRole('button', { name: 'Actions' })).toHaveAttribute('aria-haspopup', 'dialog')
  })

  it('should filter the items and navigate them from the input', async () => {
    const onSelect = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { onSelect } })
    const menu = new MenuModel({ element: container })
    const input = await openMenu(menu)

    await menu.type('save')
    expect(screen.getAllByRole('menuitem').map((el) => el.textContent)).toEqual(['Save', 'Save as'])

    await menu.pressKey('ArrowDown')
    await menu.seeHighlightedItem('Save')
    expect(input).toHaveFocus()
    expect(input).toHaveAttribute('aria-activedescendant', getHighlighted()?.id)

    await menu.pressKey('Enter')
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ value: 'save' }))
  })

  it('should move between the input and the ends of the list', async () => {
    const { container } = render(ComponentUnderTest)
    const menu = new MenuModel({ element: container })
    await openMenu(menu)

    await menu.pressKey('ArrowUp')
    await menu.seeHighlightedItem('Keep offline')

    await menu.pressKey('ArrowDown')
    await menu.dontSeeHighlightedItem()

    await menu.pressKey('ArrowDown')
    await menu.seeHighlightedItem('New file')
  })

  it('should keep typing keys in the input', async () => {
    const { container } = render(ComponentUnderTest)
    const menu = new MenuModel({ element: container })
    const input = await openMenu(menu)

    await menu.pressKey('ArrowDown')
    await menu.type('save as')
    expect(input).toHaveValue('save as')
  })

  it('should clear a highlight that the query filters out', async () => {
    const { container } = render(ComponentUnderTest)
    const menu = new MenuModel({ element: container })
    await openMenu(menu)

    await menu.pressKey('ArrowDown')
    await menu.seeHighlightedItem('New file')

    await menu.type('save')
    await menu.dontSeeHighlightedItem()
  })

  it('should highlight the first match with autoHighlight', async () => {
    const { container } = render(ComponentUnderTest, { props: { autoHighlight: true } })
    const menu = new MenuModel({ element: container })
    await openMenu(menu)

    await menu.dontSeeHighlightedItem()
    await menu.type('ren')
    await menu.seeHighlightedItem('Rename')
  })

  it('should report why the highlight changed', async () => {
    const onHighlightChange = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { onHighlightChange } })
    const menu = new MenuModel({ element: container })
    await openMenu(menu)

    await menu.pressKey('ArrowDown')
    await waitFor(() =>
      expect(onHighlightChange).toHaveBeenLastCalledWith({ highlightedValue: 'new-file', reason: 'keyboard' }),
    )

    await menu.hoverItem('Rename')
    await waitFor(() =>
      expect(onHighlightChange).toHaveBeenLastCalledWith({ highlightedValue: 'rename', reason: 'pointer' }),
    )
  })

  it('should keep focus in the input when an item is pressed', async () => {
    const { container } = render(ComponentUnderTest)
    const menu = new MenuModel({ element: container })
    const input = await openMenu(menu)

    await menu.clickItem('Keep offline')
    await menu.seeItemIsChecked('Keep offline')
    expect(input).toHaveFocus()
  })

  it('should close and return focus to the trigger on Shift+Tab', async () => {
    const { container } = render(ComponentUnderTest)
    const menu = new MenuModel({ element: container })
    await openMenu(menu)

    await user.keyboard('{Shift>}[Tab]{/Shift}')
    await menu.seeTriggerIsFocused()
    await menu.dontSeeContent()
  })

  it('should reset the query when the menu closes', async () => {
    const { container } = render(ComponentUnderTest)
    const menu = new MenuModel({ element: container })
    await openMenu(menu)

    await menu.type('save')
    await menu.pressKey('Escape')
    await openMenu(menu)
    expect(screen.getByRole('searchbox')).toHaveValue('')
    expect(screen.getAllByRole('menuitem')).toHaveLength(4)
  })
})
