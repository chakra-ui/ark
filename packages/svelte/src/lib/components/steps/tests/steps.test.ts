import user from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/svelte'
import { StepsModel } from '@zag-js/testing/vitest'
import { axe } from 'vitest-axe'
import BasicExample from '../examples/basic.svelte'
import ControlledExample from '../examples/controlled.svelte'
import VerticalExample from '../examples/vertical.svelte'
import ComponentUnderTest from './steps.test.svelte'

describe('Steps', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(BasicExample)

    expect(await axe(container)).toHaveNoViolations()
  })

  it('should move between steps with next and back and write back bind:value', async () => {
    const { container } = render(ControlledExample)
    const steps = new StepsModel({ element: container })
    const output = screen.getByText(/current step/)
    await steps.seeContent('First')

    await steps.clickNextTrigger()

    await waitFor(() => expect(output).toHaveTextContent('current step: second'))
    await steps.seeStepIsCurrent('Second')
    expect(screen.getByRole('tab', { name: 'Second' })).toHaveAttribute('aria-selected', 'true')
    await steps.seeContent('Second')
    await steps.dontSeeContent('First')

    await steps.clickPreviousTrigger()

    await waitFor(() => expect(output).toHaveTextContent('current step: first'))
    await steps.seeContent('First')
  })

  it('should move between steps with next and back from the keyboard', async () => {
    const { container } = render(BasicExample)
    const steps = new StepsModel({ element: container, interactionType: 'keyboard' })

    await steps.clickNextTrigger()
    await steps.seeStepIsCurrent('Second')
    await steps.seeContent('Second')

    await steps.clickPreviousTrigger()
    await steps.seeStepIsCurrent('First')
    await steps.seeContent('First')
  })

  it('should move focus between triggers with arrow, Home and End keys', async () => {
    const { container } = render(BasicExample)
    const steps = new StepsModel({ element: container, interactionType: 'keyboard' })

    await steps.focusTrigger('First')
    await steps.pressKey('ArrowRight')
    await steps.seeTriggerIsFocused('Second')

    await steps.pressKey('End')
    await steps.seeTriggerIsFocused('Third')

    await steps.pressKey('Home')
    await steps.seeTriggerIsFocused('First')
  })

  it('should jump to a step when its trigger is clicked', async () => {
    const { container } = render(BasicExample)
    const steps = new StepsModel({ element: container })
    const third = screen.getByRole('tab', { name: 'Third' })

    await steps.clickTrigger('Third')

    await steps.seeStepIsCurrent('Third')
    expect(third).toHaveAttribute('aria-selected', 'true')
    expect(third.closest('[data-steps-item]')).toHaveAttribute('data-current', '')
    await steps.seeContent('Third')
  })

  it('should show the completed content after the last step', async () => {
    const { container } = render(BasicExample)
    const steps = new StepsModel({ element: container })
    await steps.dontSeeCompletedContent()

    for (let i = 0; i < 3; i++) await steps.clickNextTrigger()

    await steps.seeCompletedContent()
    await steps.seeInCompletedContent('Steps Complete - Thank you for filling out the form!')
    await steps.seeNextTriggerIsDisabled()
    expect(container.querySelector('[data-steps-root]')).toHaveAttribute('data-complete', '')
    expect(container.querySelectorAll('[data-steps-indicator][data-complete]')).toHaveLength(3)
  })

  it('should mark its parts with the vertical orientation', () => {
    const { container } = render(VerticalExample)

    expect(container.querySelector('[data-steps-root]')).toHaveAttribute('data-orientation', 'vertical')
    expect(screen.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical')
    expect(screen.getByRole('tab', { name: 'First' })).toHaveAttribute('data-orientation', 'vertical')
  })

  it('should start from defaultValue', async () => {
    const { container } = render(ComponentUnderTest, { props: { defaultValue: 'second' } })
    const steps = new StepsModel({ element: container })

    await steps.seeStepIsCurrent('Second')
    expect(screen.getByRole('tab', { name: 'Second' })).toHaveAttribute('aria-selected', 'true')
    await steps.seeContent('Second')
  })

  it('should invoke onValueChange and onComplete', async () => {
    const onValueChange = vi.fn()
    const onComplete = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { onValueChange, onComplete } })
    const steps = new StepsModel({ element: container })

    await steps.clickNextTrigger()
    await waitFor(() => expect(onValueChange).toHaveBeenLastCalledWith(expect.objectContaining({ value: 'second' })))
    expect(onComplete).not.toHaveBeenCalled()

    await steps.clickNextTrigger()
    await steps.clickNextTrigger()
    await waitFor(() => expect(onComplete).toHaveBeenCalledTimes(1))
  })

  it('should disable unreached steps when linear', async () => {
    const { container } = render(ComponentUnderTest, { props: { linear: true } })
    const steps = new StepsModel({ element: container })

    await steps.seeTriggerIsDisabled('Third')
    await user.click(screen.getByRole('tab', { name: 'Third' }))
    await steps.seeStepIsCurrent('First')
    expect(screen.getByRole('tab', { name: 'First' })).toHaveAttribute('aria-selected', 'true')

    await steps.clickNextTrigger()
    await steps.seeStepIsCurrent('Second')
    await steps.seeTriggerIsDisabled('Third')
  })
})
