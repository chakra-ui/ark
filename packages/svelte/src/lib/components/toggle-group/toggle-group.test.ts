import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { ToggleGroupModel } from '@zag-js/testing/vitest'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import BindableComponentUnderTest from './tests/toggle-group-bindable.test.svelte'
import ComponentUnderTest from './tests/toggle-group.test.svelte'

describe('ToggleGroup', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(ComponentUnderTest)

    expect(await axe(container)).toHaveNoViolations()
  })

  it('should start from defaultValue', async () => {
    const { container } = render(ComponentUnderTest, { props: { defaultValue: ['a'] } })
    const toggleGroup = new ToggleGroupModel({ element: container })

    await toggleGroup.seeItemIsPressed('A')
    await toggleGroup.dontSeeItemIsPressed('B')
  })

  it('should invoke onValueChange', async () => {
    const onValueChange = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { onValueChange } })
    const toggleGroup = new ToggleGroupModel({ element: container })

    await toggleGroup.clickItem('A')
    await waitFor(() => expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ value: ['a'] })))
  })

  it('should keep a single item pressed unless multiple', async () => {
    const { container } = render(ComponentUnderTest)
    const toggleGroup = new ToggleGroupModel({ element: container })

    await toggleGroup.clickItem('A')
    await toggleGroup.clickItem('B')

    await toggleGroup.dontSeeItemIsPressed('A')
    await toggleGroup.seeItemIsPressed('B')
  })

  it('should allow multiple selection', async () => {
    const onValueChange = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { multiple: true, onValueChange } })
    const toggleGroup = new ToggleGroupModel({ element: container })

    await toggleGroup.clickItem('A')
    await toggleGroup.clickItem('B')
    await toggleGroup.seeItemIsPressed('A')
    await toggleGroup.seeItemIsPressed('B')
    await waitFor(() => expect(onValueChange).toHaveBeenLastCalledWith(expect.objectContaining({ value: ['a', 'b'] })))
  })

  it('should disable every item when disabled', () => {
    render(ComponentUnderTest, { props: { disabled: true } })

    for (const label of ['A', 'B', 'C']) expect(screen.getByText(label)).toBeDisabled()
  })

  it('should move focus with Home and End and toggle with Enter', async () => {
    const { container } = render(ComponentUnderTest)
    const toggleGroup = new ToggleGroupModel({ element: container, interactionType: 'keyboard' })

    await toggleGroup.focusItem('A')
    await toggleGroup.pressKey('End')
    await toggleGroup.seeItemIsFocused('C')

    await toggleGroup.pressKey('Home')
    await toggleGroup.seeItemIsFocused('A')

    await toggleGroup.clickItem('B')
    await toggleGroup.seeItemIsPressed('B')
  })

  it('should loop focus by default', async () => {
    const { container } = render(ComponentUnderTest)
    const toggleGroup = new ToggleGroupModel({ element: container })

    await toggleGroup.focusItem('C')
    await toggleGroup.pressKey('ArrowRight')
    await toggleGroup.seeItemIsFocused('A')
  })

  it('should not loop focus when loopFocus is false', async () => {
    const { container } = render(ComponentUnderTest, { props: { loopFocus: false } })
    const toggleGroup = new ToggleGroupModel({ element: container })

    await toggleGroup.focusItem('C')
    await toggleGroup.pressKey('ArrowRight')
    await toggleGroup.pressKey('ArrowLeft')

    await toggleGroup.seeItemIsFocused('B')
  })

  it('should set the merged data attributes', () => {
    render(ComponentUnderTest)

    expect(screen.getByTestId('root')).toHaveAttribute('data-toggle-group-root')
    expect(screen.getByText('A')).toHaveAttribute('data-toggle-group-item')
  })

  it('should follow and write back bind:value', async () => {
    const { container } = render(BindableComponentUnderTest)
    const toggleGroup = new ToggleGroupModel({ element: container })

    await toggleGroup.seeItemIsPressed('A')

    await user.click(screen.getByText('select c'))
    await toggleGroup.seeItemIsPressed('C')

    await toggleGroup.clickItem('B')
    await waitFor(() => expect(screen.getByTestId('value')).toHaveTextContent('b'))
  })
})
