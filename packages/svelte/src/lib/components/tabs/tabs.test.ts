import { fireEvent, render, screen, waitFor } from '@testing-library/svelte'
import { TabsModel } from '@zag-js/testing/vitest'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './examples/basic.svelte'
import AnimatedComponentUnderTest from './tests/tabs-animated.test.svelte'

describe('Tabs', () => {
  it('should set the presence data-state on the content', async () => {
    const { container } = render(ComponentUnderTest)
    const tabs = new TabsModel({ element: container })

    expect(screen.getByText('Make changes to your account here.')).toHaveAttribute('data-state', 'open')
    expect(screen.getByText('Change your password here.')).toHaveAttribute('data-state', 'closed')

    await tabs.clickTrigger('Password')
    await tabs.seeTriggerIsSelected('Password')

    expect(screen.getByText('Change your password here.')).toHaveAttribute('data-state', 'open')
    expect(screen.getByText('Make changes to your account here.')).toHaveAttribute('data-state', 'closed')
  })

  it('should move focus and selection with arrow, Home and End keys', async () => {
    const { container } = render(ComponentUnderTest)
    const tabs = new TabsModel({ element: container, interactionType: 'keyboard' })

    await tabs.focusTrigger('Account')
    await tabs.pressKey('ArrowRight')
    await tabs.seeTriggerIsFocused('Password')
    await tabs.seeTriggerIsSelected('Password')
    await tabs.seeContent('Password')
    await tabs.dontSeeContent('Account')

    await tabs.pressKey('End')
    await tabs.seeTriggerIsFocused('Billing')

    await tabs.pressKey('Home')
    await tabs.seeTriggerIsFocused('Account')
    await tabs.seeTriggerIsSelected('Account')
  })

  it('should keep the outgoing panel visible until its exit animation ends', async () => {
    const { container } = render(AnimatedComponentUnderTest)
    const tabs = new TabsModel({ element: container })

    const account = screen.getByText('Account panel')
    await tabs.seeContent('Account')

    await tabs.clickTrigger('Password')

    expect(account).toHaveAttribute('data-state', 'closed')
    expect(account).toBeVisible()

    await fireEvent.animationEnd(account, { animationName: 'exit' })

    await tabs.dontSeeContent('Account')
    await waitFor(() => expect(account).not.toBeVisible())
  })
})
