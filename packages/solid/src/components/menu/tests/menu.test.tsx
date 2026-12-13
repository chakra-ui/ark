import { Menu } from '@ark-ui/solid/menu'
import { render, screen, waitFor } from '@solidjs/testing-library'
import { MenuModel } from '@zag-js/testing/vitest'
import { For } from 'solid-js'
import { splitProps } from '../../../utils/split-props.ts'

interface ComponentUnderTestProps extends Menu.RootProps {
  onValueChange?: (e: { value: string }) => void
  contextMenu?: boolean
}

const ComponentUnderTest = (props: ComponentUnderTestProps) => {
  const [{ contextMenu, onValueChange }, rootProps] = splitProps(props, ['onValueChange', 'contextMenu'])
  return (
    <Menu.Root {...rootProps}>
      <Menu.Trigger>
        Open menu <Menu.Indicator />
      </Menu.Trigger>
      {contextMenu && <Menu.ContextTrigger>Open Context Menu</Menu.ContextTrigger>}
      <Menu.Positioner data-testid="positioner">
        <Menu.Content>
          <Menu.Arrow>
            <Menu.ArrowTip />
          </Menu.Arrow>
          <Menu.List>
            <Menu.ItemGroup>
              <Menu.ItemGroupLabel>Ark UI</Menu.ItemGroupLabel>
              <Menu.Item value="dialog" disabled>
                Dialog
              </Menu.Item>
            </Menu.ItemGroup>
            <Menu.Separator />
            <Menu.CheckboxItem checked value="checked">
              <Menu.ItemIndicator>✅</Menu.ItemIndicator>
              <Menu.ItemText>Check me</Menu.ItemText>
            </Menu.CheckboxItem>
            <Menu.Separator />
            <Menu.RadioItemGroup value="react" onValueChange={onValueChange}>
              <Menu.ItemGroupLabel>JS Frameworks</Menu.ItemGroupLabel>
              <For each={['react', 'solid', 'svelte', 'vue']} keyed={false}>
                {(framework) => (
                  <Menu.RadioItem value={framework()} disabled={framework() === 'svelte'}>
                    <Menu.ItemIndicator>✅</Menu.ItemIndicator>
                    <Menu.ItemText>{framework()}</Menu.ItemText>
                  </Menu.RadioItem>
                )}
              </For>
            </Menu.RadioItemGroup>
            <Menu.Separator />
            <Menu.Root>
              <Menu.TriggerItem>CSS Frameworks</Menu.TriggerItem>
              <Menu.Positioner>
                <Menu.Content>
                  <Menu.List>
                    <Menu.Item value="panda">Panda</Menu.Item>
                    <Menu.Item value="tailwind">Tailwind</Menu.Item>
                  </Menu.List>
                </Menu.Content>
              </Menu.Positioner>
            </Menu.Root>
          </Menu.List>
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>
  )
}

describe('Menu', () => {
  it('should set correct aria attributes on disabled MenuItems', async () => {
    render(() => <ComponentUnderTest />)

    expect(await screen.findByText('Dialog')).toHaveAttribute('aria-disabled', 'true')
  })

  it('should not fire onValueChange on disabled MenuItems', async () => {
    const onValueChange = vi.fn()

    const { container } = render(() => <ComponentUnderTest onValueChange={onValueChange} />)
    const menu = new MenuModel({ element: container })

    await menu.clickItem('svelte')
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('should apply correct role to MenuItemGroup', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const menu = new MenuModel({ element: container })

    await menu.clickTrigger()
    await menu.seeContent()

    await waitFor(() => expect(screen.getAllByRole('group')).toHaveLength(2))
  })

  it('should accept a custom placement', async () => {
    const { container } = render(() => <ComponentUnderTest positioning={{ placement: 'left-start' }} />)
    const menu = new MenuModel({ element: container })

    await menu.clickTrigger()
    await menu.seeContent()
    await waitFor(() => expect(screen.getByRole('menu')).toHaveAttribute('data-placement', 'left-start'))
  })

  it('should control the open state', async () => {
    const { container } = render(() => <ComponentUnderTest open />)
    const menu = new MenuModel({ element: container })

    await menu.seeContent()
    await menu.seeInContent('JS Frameworks')
  })

  it('should navigate the items with the keyboard and close on Escape', async () => {
    const { container } = render(() => <ComponentUnderTest />)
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
    const { container } = render(() => <ComponentUnderTest lazyMount />)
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
    render(() => <ComponentUnderTest lazyMount />)

    expect(screen.getByRole('button', { name: 'Open menu' })).not.toHaveAttribute('aria-controls')
  })

  it('should lazy mount and unmount on exit', async () => {
    const { container } = render(() => <ComponentUnderTest lazyMount unmountOnExit />)
    const menu = new MenuModel({ element: container })

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await menu.clickTrigger()
    await menu.seeContent()
    await waitFor(() => expect(screen.getByTestId('positioner')).toBeInTheDocument())

    await menu.clickTrigger()
    await waitFor(() => expect(screen.queryByTestId('positioner')).not.toBeInTheDocument())
  })

  it('should open on context menu', async () => {
    const { container } = render(() => <ComponentUnderTest contextMenu />)
    const menu = new MenuModel({ element: container })

    await menu.rightClickContextTrigger()
    await menu.seeContent()
    expect(screen.getByText(/Ark UI/i)).toBeVisible()
  })

  it('should forward value to the context trigger', async () => {
    const onTriggerValueChange = vi.fn()
    const { container } = render(() => (
      <Menu.Root onTriggerValueChange={onTriggerValueChange}>
        <Menu.ContextTrigger value="first">First</Menu.ContextTrigger>
        <Menu.ContextTrigger value="second">Second</Menu.ContextTrigger>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.List>
              <Menu.Item value="edit">Edit</Menu.Item>
            </Menu.List>
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Root>
    ))
    const menu = new MenuModel({ element: container })

    const first = screen.getByRole('button', { name: 'First' })
    expect(first).toHaveAttribute('data-value', 'first')
    expect(first).not.toHaveAttribute('value')

    await menu.rightClickContextTrigger({ value: 'first' })
    await menu.seeContent()
    await menu.seeItem('Edit')
    expect(onTriggerValueChange).toHaveBeenLastCalledWith(expect.objectContaining({ value: 'first' }))

    await menu.rightClickContextTrigger({ value: 'second' })
    await waitFor(() =>
      expect(onTriggerValueChange).toHaveBeenLastCalledWith(expect.objectContaining({ value: 'second' })),
    )
    await menu.seeContent()
    await menu.seeItem('Edit')
  })

  it('should open on nested menu', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const menu = new MenuModel({ element: container })

    await menu.clickTrigger()
    await menu.seeContent()

    await menu.clickItem('CSS Frameworks')
    await waitFor(() => expect(screen.getByText(/Panda/i)).toBeVisible())
  })

  it('should mark a nested trigger as a trigger item once it registers with its parent', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const menu = new MenuModel({ element: container })

    await menu.clickTrigger()
    await menu.seeContent()

    await menu.hoverItem('CSS Frameworks')
    await waitFor(() => expect(screen.getByText(/CSS Frameworks/i)).toHaveAttribute('data-menu-trigger-item'))
  })

  it('should select a radio option', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const menu = new MenuModel({ element: container })

    await menu.clickTrigger()
    await menu.seeContent()

    await menu.clickItem('react')
    await menu.seeItemIsChecked('react')
  })

  it('should select a radio option with the keyboard', async () => {
    const onValueChange = vi.fn()
    const { container } = render(() => <ComponentUnderTest onValueChange={onValueChange} />)
    const menu = new MenuModel({ element: container, interactionType: 'keyboard' })

    await menu.selectOption('vue')
    await waitFor(() => expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ value: 'vue' })))
  })
})
