import { render, screen, waitFor } from '@testing-library/svelte'
import { SwitchModel } from '@zag-js/testing/vitest'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './switch-field.test.svelte'

describe('Switch / Field', () => {
  it('should describe the hidden input with the helper and error text', async () => {
    render(ComponentUnderTest)
    await waitFor(async () =>
      expect(await screen.findByRole('switch', { name: 'Label' })).toHaveAccessibleDescription(
        'Additional Info Error Info',
      ),
    )
  })

  it('should toggle with Space', async () => {
    const { container } = render(ComponentUnderTest)
    const switchModel = new SwitchModel({ element: container, interactionType: 'keyboard' })

    await switchModel.click()
    await switchModel.seeIsChecked()
    await switchModel.seeIsFocused()

    await switchModel.click()
    await switchModel.dontSeeIsChecked()
  })
})
