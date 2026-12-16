import { render, screen, waitFor } from '@solidjs/testing-library'
import { StepsModel } from '@zag-js/testing/vitest'
import { axe } from 'vitest-axe'
import { Basic } from '../examples/basic.tsx'
import { Controlled } from '../examples/controlled.tsx'
import { RootProvider } from '../examples/root-provider.tsx'
import { Vertical } from '../examples/vertical.tsx'

const part = (name: string) => document.querySelector(`[data-steps-${name}]`)
const tab = (name: string) => screen.getByRole('tab', { name: new RegExp(name) })

describe('Steps', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(() => <Basic />)
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should start on the first step', async () => {
    const { container } = render(() => <Basic />)
    const steps = new StepsModel({ element: container })

    await steps.seeStepIsCurrent('First')
    expect(tab('First')).toHaveAttribute('aria-selected', 'true')
    expect(tab('Second')).toHaveAttribute('aria-selected', 'false')
    await steps.seeContent('First')
    await steps.dontSeeContent('Second')
    await steps.seePreviousTriggerIsDisabled()
  })

  it('should move between steps with next and back and report the current step', async () => {
    const { container } = render(() => <Controlled />)
    const steps = new StepsModel({ element: container })
    const output = screen.getByText(/current step:/)

    await steps.clickNextTrigger()

    await waitFor(() => expect(output).toHaveTextContent('current step: second'))
    await steps.seeStepIsCurrent('Second')
    expect(tab('Second')).toHaveAttribute('aria-selected', 'true')
    await steps.seeContent('Second')
    await steps.dontSeeContent('First')
    await steps.seeStepIsComplete('First')
    expect(tab('First').closest('[data-steps-item]')).toHaveAttribute('data-complete', '')

    await steps.clickPreviousTrigger()

    await waitFor(() => expect(output).toHaveTextContent('current step: first'))
    await steps.seeContent('First')
  })

  it('should move between steps with next and back from the keyboard', async () => {
    const { container } = render(() => <Basic />)
    const steps = new StepsModel({ element: container, interactionType: 'keyboard' })

    await steps.clickNextTrigger()
    await steps.seeStepIsCurrent('Second')
    await steps.seeContent('Second')

    await steps.clickPreviousTrigger()
    await steps.seeStepIsCurrent('First')
    await steps.seeContent('First')
  })

  it('should move focus between triggers with arrow, Home and End keys', async () => {
    const { container } = render(() => <Basic />)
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
    const { container } = render(() => <Basic />)
    const steps = new StepsModel({ element: container })

    await steps.clickTrigger('Third')

    await steps.seeStepIsCurrent('Third')
    expect(tab('Third')).toHaveAttribute('aria-selected', 'true')
    expect(tab('Third').closest('[data-steps-item]')).toHaveAttribute('data-current', '')
    await steps.seeContent('Third')
  })

  it('should link each tab to its panel', () => {
    render(() => <Basic />)
    const panel = screen.getByRole('tabpanel', { name: /First/ })

    expect(tab('First')).toHaveAttribute('aria-controls', panel.id)
    expect(panel).toHaveTextContent('First - Contact Info')
  })

  it('should show the completed content after the last step', async () => {
    const { container } = render(() => <Basic />)
    const steps = new StepsModel({ element: container })
    await steps.dontSeeCompletedContent()

    for (let i = 0; i < 3; i++) await steps.clickNextTrigger()

    await steps.seeCompletedContent()
    await steps.seeInCompletedContent('Steps Complete - Thank you for filling out the form!')
    await steps.seeNextTriggerIsDisabled()
    expect(part('root')).toHaveAttribute('data-complete', '')
    expect(document.querySelectorAll('[data-steps-indicator][data-complete]')).toHaveLength(3)
  })

  it('should expose the current index through useSteps', async () => {
    const { container } = render(() => <RootProvider />)
    const steps = new StepsModel({ element: container })
    const output = screen.getByText(/current step:/)
    expect(output).toHaveTextContent('current step: 1')

    await steps.clickNextTrigger()

    await waitFor(() => expect(output).toHaveTextContent('current step: 2'))
    await steps.seeStepIsCurrent('Second')
    expect(tab('Second')).toHaveAttribute('aria-selected', 'true')
  })

  it('should mark parts with the vertical orientation', () => {
    render(() => <Vertical />)

    expect(part('root')).toHaveAttribute('data-orientation', 'vertical')
    expect(screen.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical')
    expect(tab('First')).toHaveAttribute('data-orientation', 'vertical')
  })
})
