import { render, screen, waitFor } from '@testing-library/react'
import user from '@testing-library/user-event'
import { TabsModel } from '@zag-js/testing/vitest'
import { act } from 'react'
import { axe } from 'vitest-axe'
import { ComponentUnderTest } from './basic.tsx'

describe('Tabs', () => {
  it('should have no a11y violations', async () => {
    await act(async () => {
      const { container } = await act(async () => render(<ComponentUnderTest />))
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })
  })

  it('should activate tab on click', async () => {
    const onValueChange = vi.fn()
    const { container } = render(<ComponentUnderTest onValueChange={onValueChange} />)
    const tabs = new TabsModel({ element: container })

    await tabs.clickTrigger('React Trigger')
    await tabs.seeTriggerIsSelected('React Trigger')
    await waitFor(() => expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ value: 'React' })))
  })

  it('should not focus disabled tab', async () => {
    const { container } = render(<ComponentUnderTest />)
    const tabs = new TabsModel({ element: container })

    await user.click(screen.getByText('Svelte Trigger'))

    await tabs.dontSeeTriggerIsFocused('Svelte Trigger')
    await tabs.dontSeeContent('Svelte Trigger')
    expect(screen.getByText('Svelte Content')).not.toBeVisible()
  })

  it('should show content when tab is activated', async () => {
    const { container } = render(<ComponentUnderTest />)
    const tabs = new TabsModel({ element: container })

    await tabs.dontSeeContent('React Trigger')

    await tabs.clickTrigger('React Trigger')
    await tabs.seeContent('React Trigger')
  })

  it('should move focus and selection with arrow, Home and End keys', async () => {
    const { container } = render(<ComponentUnderTest defaultValue="React" />)
    const tabs = new TabsModel({ element: container, interactionType: 'keyboard' })

    await tabs.focusTrigger('React Trigger')
    await tabs.pressKey('ArrowRight')
    await tabs.seeTriggerIsFocused('Solid Trigger')
    await tabs.seeTriggerIsSelected('Solid Trigger')
    await tabs.seeContent('Solid Trigger')

    await tabs.pressKey('ArrowRight')
    await tabs.seeTriggerIsFocused('Vue Trigger')

    await tabs.pressKey('Home')
    await tabs.seeTriggerIsFocused('React Trigger')

    await tabs.pressKey('End')
    await tabs.seeTriggerIsFocused('Vue Trigger')
    await tabs.seeTriggerIsSelected('Vue Trigger')
  })

  it('should loop focus by default', async () => {
    const { container } = render(<ComponentUnderTest />)
    const tabs = new TabsModel({ element: container })

    await tabs.clickTrigger('Vue Trigger')
    await tabs.seeTriggerIsFocused('Vue Trigger')

    await tabs.pressKey('ArrowRight')
    await tabs.seeTriggerIsFocused('React Trigger')
  })

  it('should not loop focus if loop is false', async () => {
    const { container } = render(<ComponentUnderTest loopFocus={false} />)
    const tabs = new TabsModel({ element: container })

    await tabs.clickTrigger('Vue Trigger')
    await tabs.seeTriggerIsFocused('Vue Trigger')

    await tabs.pressKey('ArrowRight')
    await tabs.seeTriggerIsFocused('Vue Trigger')
  })

  it('should handle orientation', async () => {
    const { container } = render(<ComponentUnderTest orientation="vertical" />)
    const tabs = new TabsModel({ element: container })

    await tabs.clickTrigger('React Trigger')
    await tabs.seeTriggerIsFocused('React Trigger')

    await tabs.pressKey('ArrowDown')
    await tabs.seeTriggerIsFocused('Solid Trigger')
  })

  it('should render the content of tab when active', async () => {
    const { container } = render(<ComponentUnderTest defaultValue="React" />)
    const tabs = new TabsModel({ element: container })

    await tabs.seeContent('React Trigger')
  })

  it('should lazy mount a tab', async () => {
    const { container } = render(<ComponentUnderTest lazyMount />)
    const tabs = new TabsModel({ element: container })

    expect(screen.queryByText('React Content')).not.toBeInTheDocument()

    await tabs.clickTrigger('React Trigger')
    await tabs.seeContent('React Trigger')
    expect(screen.getByText('React Content')).toBeInTheDocument()
  })

  it('should lazy mount and unmount on exit a tab', async () => {
    const { container } = render(<ComponentUnderTest lazyMount unmountOnExit />)
    const tabs = new TabsModel({ element: container })

    expect(screen.queryByText('React Content')).not.toBeInTheDocument()

    await tabs.clickTrigger('React Trigger')
    await tabs.seeContent('React Trigger')

    await tabs.clickTrigger('Solid Trigger')
    await waitFor(() => expect(screen.queryByText('React Content')).not.toBeInTheDocument())
  })
})
