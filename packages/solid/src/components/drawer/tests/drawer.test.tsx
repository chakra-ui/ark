import { render, screen, waitFor } from '@solidjs/testing-library'
import { DrawerModel } from '@zag-js/testing/vitest'
import { axe } from 'vitest-axe'
import { ComponentUnderTest } from './basic.tsx'

describe('Drawer', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const drawer = new DrawerModel({ element: container })
    expect(await axe(container)).toHaveNoViolations()

    await drawer.clickTrigger()
    await drawer.seeContent()
    expect(await axe(screen.getByRole('dialog'))).toHaveNoViolations()
  })

  it('should open with the trigger and close with the close trigger', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const drawer = new DrawerModel({ element: container })
    const trigger = screen.getByRole('button', { name: 'Open Drawer' })

    await drawer.clickTrigger()
    await drawer.seeContent()
    expect(trigger).toHaveAttribute('aria-expanded', 'true')

    await drawer.clickCloseTrigger()
    await drawer.dontSeeContent()
  })

  it('should label the content with its title and description', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const drawer = new DrawerModel({ element: container })

    await drawer.clickTrigger()
    await drawer.seeContent()

    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAccessibleName('Drawer Title')
    expect(dialog).toHaveAccessibleDescription('Drawer Description')
  })

  it('should close on Escape and return focus to the trigger', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const drawer = new DrawerModel({ element: container })

    await drawer.clickTrigger()
    await drawer.seeContent()
    await waitFor(() => expect(screen.getByRole('dialog')).toContainElement(document.activeElement as HTMLElement))

    await drawer.pressKey('Escape')

    await drawer.dontSeeContent()
    await drawer.seeTriggerIsFocused()
  })

  it('should call onOpenChange', async () => {
    const onOpenChange = vi.fn()
    const { container } = render(() => <ComponentUnderTest onOpenChange={onOpenChange} />)
    const drawer = new DrawerModel({ element: container })

    await drawer.clickTrigger()
    await drawer.seeContent()
    expect(onOpenChange).toHaveBeenLastCalledWith(expect.objectContaining({ open: true }))

    await drawer.clickCloseTrigger()
    expect(onOpenChange).toHaveBeenLastCalledWith(expect.objectContaining({ open: false }))
  })

  it('should stay open when controlled', async () => {
    const onOpenChange = vi.fn()
    const { container } = render(() => <ComponentUnderTest open onOpenChange={onOpenChange} />)
    const drawer = new DrawerModel({ element: container })

    await drawer.clickCloseTrigger()
    await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(expect.objectContaining({ open: false })))

    await drawer.seeContent()
    expect(screen.getByRole('dialog')).toHaveAttribute('data-state', 'open')
  })

  it('should lazy mount', async () => {
    const { container } = render(() => <ComponentUnderTest lazyMount />)
    const drawer = new DrawerModel({ element: container })

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await drawer.clickTrigger()
    await drawer.seeContent()
    expect(screen.getByTestId('positioner')).toBeInTheDocument()
  })

  it('should lazy mount and unmount on exit', async () => {
    const { container } = render(() => <ComponentUnderTest lazyMount unmountOnExit />)
    const drawer = new DrawerModel({ element: container })

    await drawer.clickTrigger()
    await drawer.seeContent()
  })

  it('should set the merged data attributes and the swipe direction', async () => {
    const { container } = render(() => <ComponentUnderTest swipeDirection="end" />)
    const drawer = new DrawerModel({ element: container })
    const trigger = screen.getByRole('button', { name: 'Open Drawer' })

    await drawer.clickTrigger()
    await drawer.seeContent()
    await drawer.seeSwipeDirection('right')

    expect(screen.getByRole('dialog')).toHaveAttribute('data-drawer-content')
    expect(screen.getByTestId('positioner')).toHaveAttribute('data-drawer-positioner')
    expect(screen.getByTestId('grabber')).toHaveAttribute('data-drawer-grabber')
    expect(trigger).toHaveAttribute('data-drawer-trigger')
  })
})
