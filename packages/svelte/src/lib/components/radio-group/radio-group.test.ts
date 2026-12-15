import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { RadioGroupModel } from '@zag-js/testing/vitest'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import BindableComponentUnderTest from './tests/radio-group-bindable.test.svelte'
import ComponentUnderTest from './tests/radio-group.test.svelte'

describe('RadioGroup', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(ComponentUnderTest)

    expect(await axe(container)).toHaveNoViolations()
  })

  it('should label the group', async () => {
    const { container } = render(ComponentUnderTest)
    const radioGroup = new RadioGroupModel({ element: container })

    await radioGroup.seeIsLabelled()
    expect(screen.getByRole('radiogroup')).toHaveAccessibleName('Framework')
  })

  it('should select an item when clicked and invoke onValueChange', async () => {
    const onValueChange = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { onValueChange } })
    const radioGroup = new RadioGroupModel({ element: container })

    await radioGroup.clickItem('Solid')

    await radioGroup.seeItemIsChecked('Solid')
    await waitFor(() => expect(onValueChange).toHaveBeenCalledWith({ value: 'solid' }))
  })

  it('should check the focused item with Space', async () => {
    const { container } = render(ComponentUnderTest)
    const radioGroup = new RadioGroupModel({ element: container, interactionType: 'keyboard' })

    await radioGroup.clickItem('Vue')
    await radioGroup.seeItemIsFocused('Vue')
    await radioGroup.seeItemIsChecked('Vue')
  })

  it('should move the selection with arrow keys', async () => {
    const { container } = render(ComponentUnderTest, { props: { defaultValue: 'react' } })
    const radioGroup = new RadioGroupModel({ element: container, interactionType: 'keyboard' })

    await radioGroup.focusItem('React')
    await user.keyboard('{ArrowDown}')
    await radioGroup.seeItemIsChecked('Solid')
    await radioGroup.seeItemIsFocused('Solid')
  })

  it('should not select a disabled item', async () => {
    const onValueChange = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { onValueChange } })
    const radioGroup = new RadioGroupModel({ element: container })

    await radioGroup.clickItem('Svelte')

    await radioGroup.dontSeeItemIsChecked('Svelte')
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('should start from defaultValue', async () => {
    const { container } = render(ComponentUnderTest, { props: { defaultValue: 'vue' } })
    const radioGroup = new RadioGroupModel({ element: container })

    await radioGroup.seeItemIsChecked('Vue')
  })

  it('should disable every item when the group is disabled', async () => {
    const { container } = render(ComponentUnderTest, { props: { disabled: true } })
    const radioGroup = new RadioGroupModel({ element: container })

    expect(screen.getAllByRole('radio')).toHaveLength(4)
    for (const label of ['React', 'Solid', 'Vue', 'Svelte']) await radioGroup.seeItemIsDisabled(label)
  })

  it('should set the merged data attributes', () => {
    render(ComponentUnderTest)

    expect(screen.getByRole('radiogroup')).toHaveAttribute('data-radio-group-root')
    expect(screen.getByTestId('item-react')).toHaveAttribute('data-radio-group-item')
    expect(screen.getByText('Framework')).toHaveAttribute('data-radio-group-label')
  })

  it('should follow and write back bind:value', async () => {
    const { container } = render(BindableComponentUnderTest)
    const radioGroup = new RadioGroupModel({ element: container })

    await radioGroup.seeItemIsChecked('react')

    await user.click(screen.getByText('select vue'))
    await radioGroup.seeItemIsChecked('vue')

    await radioGroup.clickItem('solid')
    await waitFor(() => expect(screen.getByTestId('value')).toHaveTextContent('solid'))
  })
})
