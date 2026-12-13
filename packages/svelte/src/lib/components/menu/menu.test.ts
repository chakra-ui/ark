import { render, screen } from '@testing-library/svelte'
import { MenuModel } from '@zag-js/testing/vitest'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './menu.test.svelte'

describe('Menu part attributes', () => {
  it('renders the trigger with the data-menu-trigger attribute and no legacy scope/part attributes', () => {
    render(ComponentUnderTest)
    const trigger = screen.getByText('Open')
    expect(trigger).toHaveAttribute('data-menu-trigger')
    expect(trigger).not.toHaveAttribute('data-scope')
    expect(trigger).not.toHaveAttribute('data-part')
  })

  it('renders the separator with the data-menu-separator attribute and no legacy scope/part attributes', async () => {
    const { container } = render(ComponentUnderTest)
    const menu = new MenuModel({ element: container })

    await menu.clickTrigger()
    await menu.seeContent()

    const separator = document.querySelector('[data-menu-separator]')
    expect(separator).not.toBeNull()
    expect(separator).not.toHaveAttribute('data-scope')
    expect(separator).not.toHaveAttribute('data-part')
  })
})

describe('Menu', () => {
  it('should navigate the items with the keyboard and close on Escape', async () => {
    const { container } = render(ComponentUnderTest)
    const menu = new MenuModel({ element: container, interactionType: 'keyboard' })

    await menu.clickTrigger()
    await menu.seeContent()
    await menu.seeItemIsHighlighted('New')

    await menu.pressKey('ArrowDown')
    await menu.seeItemIsHighlighted('Exit')

    await menu.pressKey('Escape')
    await menu.dontSeeContent()
    await menu.seeTriggerIsFocused()
  })
})
