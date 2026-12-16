import { act, render, screen, waitFor } from '@testing-library/react'
import { ToggleGroupModel } from '@zag-js/testing/vitest'
import { axe } from 'vitest-axe'
import { ComponentUnderTest } from './basic.tsx'

describe('ToggleGroup', () => {
  it('should have no a11y violations', async () => {
    const { container } = await act(async () => render(<ComponentUnderTest />))
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should handle default value', async () => {
    const { container } = render(<ComponentUnderTest defaultValue={['a']} />)
    const toggleGroup = new ToggleGroupModel({ element: container })

    await toggleGroup.seeItemIsPressed('A')
  })

  it('should handle onValueChange', async () => {
    const onValueChange = vi.fn()
    const { container } = render(<ComponentUnderTest onValueChange={onValueChange} />)
    const toggleGroup = new ToggleGroupModel({ element: container })

    await toggleGroup.clickItem('A')
    await toggleGroup.seeItemIsPressed('A')
    await waitFor(() => expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ value: ['a'] })))
  })

  it('should handle multiple selection', async () => {
    const onValueChange = vi.fn()
    const { container } = render(<ComponentUnderTest multiple onValueChange={onValueChange} />)
    const toggleGroup = new ToggleGroupModel({ element: container })

    await toggleGroup.clickItem('A')
    await toggleGroup.clickItem('B')
    await toggleGroup.seeItemIsPressed('A')
    await toggleGroup.seeItemIsPressed('B')
    await waitFor(() => expect(onValueChange).toHaveBeenLastCalledWith(expect.objectContaining({ value: ['a', 'b'] })))
  })

  it('should handle disabled state', () => {
    render(<ComponentUnderTest disabled />)

    expect(screen.getByText('A')).toBeDisabled()
    expect(screen.getByText('B')).toBeDisabled()
    expect(screen.getByText('C')).toBeDisabled()
  })

  it('should move focus with arrow, Home and End keys and toggle with Enter', async () => {
    const { container } = render(<ComponentUnderTest />)
    const toggleGroup = new ToggleGroupModel({ element: container, interactionType: 'keyboard' })

    await toggleGroup.focusItem('A')
    await toggleGroup.pressKey('ArrowRight')
    await toggleGroup.seeItemIsFocused('B')

    await toggleGroup.pressKey('End')
    await toggleGroup.seeItemIsFocused('C')

    await toggleGroup.pressKey('Home')
    await toggleGroup.seeItemIsFocused('A')

    await toggleGroup.clickItem('B')
    await toggleGroup.seeItemIsPressed('B')
    await toggleGroup.dontSeeItemIsPressed('A')
  })

  it('should loop focus by default', async () => {
    const { container } = render(<ComponentUnderTest />)
    const toggleGroup = new ToggleGroupModel({ element: container })

    await toggleGroup.clickItem('C')
    await toggleGroup.seeItemIsFocused('C')

    await toggleGroup.pressKey('ArrowRight')
    await toggleGroup.seeItemIsFocused('A')
  })

  it('should not loop focus if disabled', async () => {
    const { container } = render(<ComponentUnderTest loopFocus={false} />)
    const toggleGroup = new ToggleGroupModel({ element: container })

    await toggleGroup.clickItem('C')
    await toggleGroup.seeItemIsFocused('C')

    await toggleGroup.pressKey('ArrowRight')
    await toggleGroup.dontSeeItemIsFocused('A')
    await toggleGroup.seeItemIsFocused('C')
  })
})
