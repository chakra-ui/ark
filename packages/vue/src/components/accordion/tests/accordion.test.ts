import { render, screen, waitFor } from '@testing-library/vue'
import { AccordionModel } from '@zag-js/testing/vitest'
import ComponentUnderTest from './accordion.test.vue'
import DisabledComponentUnderTest from './accordion-disabled.test.vue'

describe('Accordion', () => {
  it('should not have an expanded item by default', async () => {
    const { container } = render(ComponentUnderTest)
    const accordion = new AccordionModel({ element: container })

    await accordion.dontSeeContent('React Trigger')
  })

  it('should open item specified in defaultValue', async () => {
    const { container } = render(ComponentUnderTest, { props: { modelValue: ['Solid'] } })
    const accordion = new AccordionModel({ element: container })

    await accordion.seeContent('Solid Trigger')
  })

  it('should collapse an expanded item when collapsible is true', async () => {
    const { container } = render(ComponentUnderTest, { props: { collapsible: true } })
    const accordion = new AccordionModel({ element: container })

    await accordion.clickTrigger('React Trigger')
    await accordion.seeContent('React Trigger')

    await accordion.clickTrigger('React Trigger')
    await accordion.dontSeeContent('React Trigger')
  })

  it('should toggle an item with the keyboard', async () => {
    const { container } = render(ComponentUnderTest, { props: { collapsible: true } })
    const accordion = new AccordionModel({ element: container, interactionType: 'keyboard' })

    await accordion.clickTrigger('React Trigger')
    await accordion.seeContent('React Trigger')
    await accordion.seeTriggerIsFocused('React Trigger')

    await accordion.clickTrigger('React Trigger')
    await accordion.dontSeeContent('React Trigger')
  })

  it('should disable all items when disabled is true', async () => {
    const { container } = render(ComponentUnderTest, { props: { disabled: true } })
    const accordion = new AccordionModel({ element: container })

    await accordion.seeTriggerIsDisabled('React Trigger')
  })

  it('should allow multiple items to be expanded when multiple is true', async () => {
    const { container } = render(ComponentUnderTest, { props: { multiple: true } })
    const accordion = new AccordionModel({ element: container })

    await accordion.clickTrigger('React Trigger')
    await accordion.clickTrigger('Vue Trigger')

    await accordion.seeContent('React Trigger')
    await accordion.seeContent('Vue Trigger')
  })

  it('should call onValueChange when an item is clicked', async () => {
    const onValueChange = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { onValueChange } })
    const accordion = new AccordionModel({ element: container })

    await accordion.clickTrigger('React Trigger')
    await waitFor(() => expect(onValueChange).toHaveBeenCalled())
  })

  it('should call onFocusChange when focus changes', async () => {
    const onFocusChange = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { onFocusChange } })
    const accordion = new AccordionModel({ element: container })

    await accordion.focusTrigger('React Trigger')
    await accordion.seeTriggerIsFocused('React Trigger')

    await waitFor(() => expect(onFocusChange).toHaveBeenCalled())
  })

  it('should not collapse the current visible item', async () => {
    const { container } = render(ComponentUnderTest, { props: { collapsible: false } })
    const accordion = new AccordionModel({ element: container })

    await accordion.clickTrigger('React Trigger')
    await accordion.seeContent('React Trigger')

    await accordion.clickTrigger('React Trigger')
    await accordion.seeContent('React Trigger')
  })

  it('should move the focus to the next element when pressing tab', async () => {
    const { container } = render(ComponentUnderTest)
    const accordion = new AccordionModel({ element: container })

    await accordion.clickTrigger('React Trigger')

    await accordion.pressKey('Tab')
    await accordion.seeTriggerIsFocused('Solid Trigger')
  })

  it('should lazy mount an accordion item', async () => {
    const { container } = render(ComponentUnderTest, { props: { lazyMount: true, collapsible: true } })
    const accordion = new AccordionModel({ element: container })

    expect(screen.queryByText('React Content')).not.toBeInTheDocument()
    await accordion.clickTrigger('React Trigger')

    await accordion.seeContent('React Trigger')
    expect(screen.getByText('React Content')).toBeVisible()
    await accordion.clickTrigger('React Trigger')

    await accordion.dontSeeContent('React Trigger')
    await waitFor(() => expect(screen.queryByText('React Content')).not.toBeVisible())
  })

  it('should not have aria-controls if lazy mounted', async () => {
    const { container } = render(ComponentUnderTest, { props: { lazyMount: true } })
    const accordion = new AccordionModel({ element: container })

    const button = screen.getByRole('button', { name: 'React Trigger' })

    expect(button).not.toHaveAttribute('aria-controls')

    await accordion.clickTrigger('React Trigger')
    expect(button).toHaveAttribute('aria-controls')
  })

  it('should lazy mount and unmount on exit an accordion item', async () => {
    const { container } = render(ComponentUnderTest, {
      props: { lazyMount: true, unmountOnExit: true, collapsible: true },
    })
    const accordion = new AccordionModel({ element: container })

    expect(screen.queryByText('React Content')).not.toBeInTheDocument()

    await accordion.clickTrigger('React Trigger')
    await accordion.seeContent('React Trigger')

    await accordion.clickTrigger('React Trigger')
    await waitFor(() => expect(screen.queryByText('React Content')).not.toBeInTheDocument())
  })

  it('should inherit disabled from root when item does not set it', async () => {
    const { container } = render(DisabledComponentUnderTest)
    const accordion = new AccordionModel({ element: container })

    await accordion.seeTriggerIsDisabled('React Trigger')
  })
})
