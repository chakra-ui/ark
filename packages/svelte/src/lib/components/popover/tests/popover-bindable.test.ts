import { render, screen, waitFor } from '@testing-library/svelte'
import { PopoverModel } from '@zag-js/testing/vitest'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './popover-bindable.test.svelte'

describe('Popover / bindable', () => {
  it('should write back bind:triggerValue', async () => {
    const { container } = render(ComponentUnderTest)
    const popover = new PopoverModel({ element: container })

    await popover.clickTrigger({ value: 'second' })
    await popover.seeContent({ value: 'second' })
    await waitFor(() => expect(screen.getByTestId('trigger')).toHaveTextContent('second'))
  })

  it('should hide the popover when escape is pressed', async () => {
    const { container } = render(ComponentUnderTest)
    const popover = new PopoverModel({ element: container, interactionType: 'keyboard' })

    await popover.clickTrigger({ value: 'first' })
    await popover.seeContent({ value: 'first' })

    await popover.pressKey('Escape')
    await popover.dontSeeContent({ value: 'first' })
    await popover.seeTriggerIsFocused({ value: 'first' })
  })
})
