import user from '@testing-library/user-event'
import { render, waitFor } from '@testing-library/vue'
import { RadioGroupModel } from '@zag-js/testing/vitest'
import { axe } from 'vitest-axe'
import ComponentUnderTest from './radio-group.test.vue'

describe('Radio Group', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(ComponentUnderTest)
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should be labelled by its label', async () => {
    const { container } = render(ComponentUnderTest)
    const radioGroup = new RadioGroupModel({ element: container })

    await radioGroup.seeIsLabelled()
  })

  it('should invoke onValueChange if another value has selected', async () => {
    const onValueChange = vi.fn()

    const { container } = render(ComponentUnderTest, {
      props: {
        onValueChange,
      },
    })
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

  it('should not invoke onValueChange if option is disabled', async () => {
    const onValueChange = vi.fn()

    const { container } = render(ComponentUnderTest, {
      props: {
        onValueChange,
      },
    })
    const radioGroup = new RadioGroupModel({ element: container })

    await radioGroup.seeItemIsDisabled('Svelte')
    await radioGroup.clickItem('Svelte')
    await radioGroup.dontSeeItemIsChecked('Svelte')
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
