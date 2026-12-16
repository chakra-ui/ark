import { render, screen, waitFor } from '@testing-library/svelte'
import { DialogModel } from '@zag-js/testing/vitest'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './dialog-bindable.test.svelte'

describe('Dialog / bindable', () => {
  it('should write back bind:triggerValue', async () => {
    render(ComponentUnderTest)
    const dialog = new DialogModel({ element: screen.getByText('Second') })

    await dialog.clickTrigger()
    await dialog.seeContent()
    await waitFor(() => expect(screen.getByTestId('trigger')).toHaveTextContent('second'))
  })

  it('should close on Escape and return focus to the trigger', async () => {
    render(ComponentUnderTest)
    const dialog = new DialogModel({ element: screen.getByText('Second'), interactionType: 'keyboard' })

    await dialog.clickTrigger()
    await dialog.seeContent()

    await dialog.pressKey('Escape')
    await dialog.dontSeeContent()
    await dialog.seeTriggerIsFocused()
  })
})
