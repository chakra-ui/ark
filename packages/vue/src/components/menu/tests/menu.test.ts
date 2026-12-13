import { render, screen, waitFor } from '@testing-library/vue'
import { MenuModel } from '@zag-js/testing/vitest'
import SeparatorAsChildComponentUnderTest from './menu-separator-as-child.test.vue'
import NestedComponentUnderTest from './menu-nested.test.vue'
import ComponentUnderTest from './menu.test.vue'

describe('Menu', () => {
  it('should set correct aria attributes on disabled MenuItems', () => {
    render(ComponentUnderTest)

    expect(screen.getByText('Dialog')).toHaveAttribute('aria-disabled', 'true')
  })

  it('should not fire onValueChange on disabled MenuItems', async () => {
    const { container, emitted } = render(ComponentUnderTest)
    const menu = new MenuModel({ element: container })
    expect(emitted()).not.toHaveProperty('valueChange')

    await menu.clickItem('svelte')

    expect(emitted()).not.toHaveProperty('valueChange')
  })

  it('should apply correct role to MenuItemGroup', async () => {
    const { container } = render(ComponentUnderTest)
    const menu = new MenuModel({ element: container })

    await menu.clickTrigger()
    await menu.seeContent()

    await waitFor(() => expect(screen.getAllByRole('group')).toHaveLength(2))
  })

  it('should accept a custom placement', async () => {
    const { container } = render(ComponentUnderTest, {
      props: { dir: 'rtl', positioning: { placement: 'left-start' } },
    })
    const menu = new MenuModel({ element: container })

    await menu.clickTrigger()
    await menu.seeContent()

    expect(screen.getByRole('menu')).toHaveAttribute('data-placement', 'left-start')
  })

  it('should control the open state', async () => {
    const { container } = render(ComponentUnderTest, { props: { open: true } })
    const menu = new MenuModel({ element: container })

    await menu.seeContent()
    await menu.seeInContent('JS Frameworks')
  })

  it('should navigate the items with the keyboard and close on Escape', async () => {
    const { container } = render(ComponentUnderTest)
    const menu = new MenuModel({ element: container, interactionType: 'keyboard' })

    await menu.clickTrigger()
    await menu.seeContent()
    await menu.seeItemIsHighlighted('Check me')

    await menu.pressKey('ArrowDown')
    await menu.seeItemIsHighlighted('react')

    await menu.pressKey('Escape')
    await menu.dontSeeContent()
    await menu.seeTriggerIsFocused()
  })

  it('should be able to lazy mount', async () => {
    const { container } = render(ComponentUnderTest, { props: { lazyMount: true } })
    const menu = new MenuModel({ element: container })

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await menu.clickTrigger()
    await menu.seeContent()
    expect(screen.getByTestId('positioner')).toBeInTheDocument()

    await menu.clickTrigger()
    await menu.dontSeeContent()
    expect(screen.getByTestId('positioner')).toBeInTheDocument()
  })

  it('should not have aria-controls if lazy mounted', async () => {
    render(ComponentUnderTest, { props: { lazyMount: true } })

    expect(screen.getByRole('button', { name: 'Open menu' })).not.toHaveAttribute('aria-controls')
  })

  it('should lazy mount and unmount on exit', async () => {
    const { container } = render(ComponentUnderTest, { props: { lazyMount: true, unmountOnExit: true } })
    const menu = new MenuModel({ element: container })

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await menu.clickTrigger()
    await menu.seeContent()
    expect(screen.getByTestId('positioner')).toBeInTheDocument()

    await menu.clickTrigger()
    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()
  })

  it('should open on context menu', async () => {
    const { container } = render(ComponentUnderTest, { props: { contextMenu: true } })
    const menu = new MenuModel({ element: container })

    await menu.rightClickContextTrigger()
    await menu.seeContent()
    expect(screen.getByText(/Ark UI/i)).toBeVisible()
  })

  it('should open on nested menu', async () => {
    const { container } = render(ComponentUnderTest)
    const menu = new MenuModel({ element: container })

    await menu.clickTrigger()
    await menu.seeContent()

    await menu.clickItem('CSS Frameworks')
    await waitFor(() => expect(screen.getByText(/Panda/i)).toBeVisible())
  })

  it('should select a radio option', async () => {
    const { container } = render(ComponentUnderTest)
    const menu = new MenuModel({ element: container })

    await menu.clickTrigger()
    await menu.seeContent()

    await menu.clickItem('react')
    await menu.seeItemIsChecked('react')
  })

  it('should select a radio option with the keyboard', async () => {
    const { container } = render(ComponentUnderTest)
    const menu = new MenuModel({ element: container, interactionType: 'keyboard' })

    await menu.selectOption('vue')
    await menu.seeItemIsChecked('vue')
    await menu.dontSeeItemIsChecked('react')
  })

  it('should render the slotted element when Separator uses asChild', () => {
    render(SeparatorAsChildComponentUnderTest)

    const separator = screen.getByTestId('separator')
    expect(separator).toHaveAttribute('data-menu-separator')
  })

  it('should close with the parent-close reason when the parent layer closes', async () => {
    const onOpenChange = vi.fn()
    const { container, rerender } = render(NestedComponentUnderTest, { props: { dialogOpen: true, onOpenChange } })
    const menu = new MenuModel({ element: container })

    await menu.clickTrigger()
    await menu.seeContent()
    await menu.seeItem('Edit')

    await rerender({ dialogOpen: false })
    await waitFor(() =>
      expect(onOpenChange).toHaveBeenCalledWith(expect.objectContaining({ open: false, reason: 'parent-close' })),
    )
  })
})
