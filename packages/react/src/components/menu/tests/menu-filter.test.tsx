import { useListCollection } from '@ark-ui/react/collection'
import { useFilter } from '@ark-ui/react/locale'
import { Menu } from '@ark-ui/react/menu'
import { render, screen, waitFor } from '@testing-library/react'
import user from '@testing-library/user-event'
import { MenuModel } from '@zag-js/testing/vitest'
import { useState } from 'react'
import { renderToString } from 'react-dom/server'
import { axe } from 'vitest-axe'

const actions = [
  { label: 'New file', value: 'new-file' },
  { label: 'Save', value: 'save' },
  { label: 'Save as', value: 'save-as' },
  { label: 'Rename', value: 'rename' },
]

const FilterMenu = (props: Menu.RootProps) => {
  const rootProps = props
  const { contains } = useFilter({ sensitivity: 'base' })
  const [query, setQuery] = useState('')
  const [checked, setChecked] = useState(false)
  const { collection, filter } = useListCollection({ initialItems: actions, filter: contains })

  const handleQueryChange = (value: string) => {
    setQuery(value)
    filter(value)
  }

  return (
    <Menu.Root popupType="dialog" onOpenChange={(details) => !details.open && handleQueryChange('')} {...rootProps}>
      <Menu.Trigger>Actions</Menu.Trigger>
      <Menu.Positioner>
        <Menu.Content>
          <Menu.Input
            aria-label="Filter actions"
            value={query}
            onChange={(event) => handleQueryChange(event.currentTarget.value)}
          />
          {collection.size === 0 && <div>No actions found</div>}
          <Menu.List>
            {collection.items.map((item) => (
              <Menu.Item key={item.value} value={item.value}>
                {item.label}
              </Menu.Item>
            ))}
            <Menu.CheckboxItem value="offline" closeOnSelect={false} checked={checked} onCheckedChange={setChecked}>
              <Menu.ItemText>Keep offline</Menu.ItemText>
            </Menu.CheckboxItem>
          </Menu.List>
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>
  )
}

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
    const { container } = render(<FilterMenu />)
    await openMenu(new MenuModel({ element: container }))
    expect(await axe(container)).toHaveNoViolations()
  })

  it('should render a dialog that holds the search box and a menu list', async () => {
    const { container } = render(<FilterMenu />)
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
    const { container } = render(<FilterMenu onSelect={onSelect} />)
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
    const { container } = render(<FilterMenu />)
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
    const { container } = render(<FilterMenu />)
    const menu = new MenuModel({ element: container })
    const input = await openMenu(menu)

    await menu.pressKey('ArrowDown')
    await menu.type('save as')
    expect(input).toHaveValue('save as')
  })

  it('should clear a highlight that the query filters out', async () => {
    const { container } = render(<FilterMenu />)
    const menu = new MenuModel({ element: container })
    await openMenu(menu)

    await menu.pressKey('ArrowDown')
    await menu.seeHighlightedItem('New file')

    await menu.type('save')
    await menu.dontSeeHighlightedItem()
  })

  it('should highlight the first match with autoHighlight', async () => {
    const { container } = render(<FilterMenu autoHighlight />)
    const menu = new MenuModel({ element: container })
    await openMenu(menu)

    await menu.dontSeeHighlightedItem()
    await menu.type('ren')
    await menu.seeHighlightedItem('Rename')
  })

  it('should highlight the first item on open with autoHighlight="always"', async () => {
    const { container } = render(<FilterMenu autoHighlight="always" />)
    const menu = new MenuModel({ element: container })
    await openMenu(menu)
    await menu.seeHighlightedItem('New file')
  })

  it('should report why the highlight changed', async () => {
    const onHighlightChange = vi.fn()
    const { container } = render(<FilterMenu onHighlightChange={onHighlightChange} />)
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
    const { container } = render(<FilterMenu />)
    const menu = new MenuModel({ element: container })
    const input = await openMenu(menu)

    await menu.clickItem('Keep offline')
    await menu.seeItemIsChecked('Keep offline')
    expect(input).toHaveFocus()
  })

  it('should close and return focus to the trigger on Shift+Tab', async () => {
    const { container } = render(<FilterMenu />)
    const menu = new MenuModel({ element: container })
    await openMenu(menu)

    await user.keyboard('{Shift>}[Tab]{/Shift}')
    await menu.seeTriggerIsFocused()
    await menu.dontSeeContent()
  })

  it('should reset the query when the menu closes', async () => {
    const { container } = render(<FilterMenu />)
    const menu = new MenuModel({ element: container })
    await openMenu(menu)

    await menu.type('save')
    await menu.pressKey('Escape')
    await openMenu(menu)
    expect(screen.getByRole('searchbox')).toHaveValue('')
    expect(screen.getAllByRole('menuitem')).toHaveLength(4)
  })

  it('should mark only the highlighted item as selected in WebKit', async () => {
    const { container } = render(<FilterMenu />)
    const menu = new MenuModel({ element: container })
    await openMenu(menu)

    await menu.pressKey('ArrowDown')
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: 'New file' })).toHaveAttribute('aria-selected', 'true'),
    )

    await menu.pressKey('ArrowDown')
    await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Save' })).toHaveAttribute('aria-selected', 'true'))
    expect(screen.getByRole('menuitem', { name: 'New file' })).not.toHaveAttribute('aria-selected')
  })

  it('should not render aria-selected on the server', () => {
    const html = renderToString(<FilterMenu defaultOpen defaultHighlightedValue="save" />)
    expect(html).toContain('data-highlighted')
    expect(html).not.toContain('aria-selected')
  })
})
