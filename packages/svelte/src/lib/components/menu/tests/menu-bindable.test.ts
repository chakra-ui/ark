import { render, screen, waitFor } from '@testing-library/svelte'
import { MenuModel } from '@zag-js/testing/vitest'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './menu-bindable.test.svelte'

describe('Menu / bindable', () => {
  it('should write back bind:triggerValue', async () => {
    const { container } = render(ComponentUnderTest)
    const menu = new MenuModel({ element: container })

    await menu.clickTrigger({ value: 'second' })
    await menu.seeContent({ value: 'second' })
    await waitFor(() => expect(screen.getByTestId('trigger')).toHaveTextContent('second'))
  })

  it('should write back bind:highlightedValue', async () => {
    const { container } = render(ComponentUnderTest)
    const menu = new MenuModel({ element: container })

    await menu.clickTrigger({ value: 'first' })
    await menu.seeContent({ value: 'first' })
    await menu.pressKey('ArrowDown')
    await menu.seeItemIsHighlighted('Edit', { value: 'first' })
    await waitFor(() => expect(screen.getByTestId('highlighted')).not.toHaveTextContent('null'))
  })
})
