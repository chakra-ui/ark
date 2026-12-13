import { screen, waitFor } from '@testing-library/dom'
import { StepsModel } from '@zag-js/testing/vitest'

import { mount as Basic } from '../examples/basic.js'
import { mount as Controlled } from '../examples/controlled.js'
import { mount as Vertical } from '../examples/vertical.js'
import { mount } from '../../../test-utils.js'

test('next and back move between steps and report the current step', async () => {
  const steps = new StepsModel({ element: mount(Controlled) })
  const root = document.querySelector('ark-steps')!
  const output = document.querySelector('output')!
  await steps.seeContent('First')

  await steps.clickNextTrigger()

  await waitFor(() => expect(output).toHaveTextContent('current step: second'))
  expect(root).toHaveAttribute('value', 'second')
  await steps.seeStepIsCurrent('Second')
  await steps.seeContent('Second')
  await steps.dontSeeContent('First')

  await steps.clickPreviousTrigger()

  await waitFor(() => expect(output).toHaveTextContent('current step: first'))
  await steps.seeContent('First')
})

test('Enter on next and back moves between steps', async () => {
  const steps = new StepsModel({ element: mount(Basic), interactionType: 'keyboard' })
  await steps.seeStepIsCurrent('First')

  await steps.clickNextTrigger()
  await steps.seeStepIsCurrent('Second')
  await steps.seeContent('Second')

  await steps.clickPreviousTrigger()
  await steps.seeStepIsCurrent('First')
})

test('arrow keys, Home and End move focus between step triggers', async () => {
  const steps = new StepsModel({ element: mount(Basic), interactionType: 'keyboard' })

  await steps.focusTrigger('First')
  await steps.pressKey('ArrowRight')
  await steps.seeTriggerIsFocused('Second')

  await steps.pressKey('End')
  await steps.seeTriggerIsFocused('Third')

  await steps.pressKey('Home')
  await steps.seeTriggerIsFocused('First')
})

test('clicking a step trigger jumps to that step', async () => {
  const steps = new StepsModel({ element: mount(Basic) })

  await steps.clickTrigger('Third')

  await steps.seeStepIsCurrent('Third')
  expect(screen.getByRole('tab', { name: 'Third' })).toHaveAttribute('aria-selected', 'true')
  expect(document.querySelector('ark-steps-item[value=third]')).toHaveAttribute('data-current', '')
  await steps.seeContent('Third')
})

test('the completed content shows after the last step', async () => {
  const steps = new StepsModel({ element: mount(Basic) })
  await steps.dontSeeCompletedContent()

  for (let i = 0; i < 3; i++) await steps.clickNextTrigger()

  await steps.seeCompletedContent()
  await steps.seeInCompletedContent('Steps Complete - Thank you for filling out the form!')
  await steps.seeNextTriggerIsDisabled()
  expect(document.querySelector('ark-steps')).toHaveAttribute('data-complete', '')
  expect(document.querySelectorAll('ark-steps-indicator[data-complete]')).toHaveLength(3)
})

test('vertical steps mark their parts with the vertical orientation', async () => {
  mount(Vertical)

  await waitFor(() => expect(document.querySelector('ark-steps')).toHaveAttribute('data-orientation', 'vertical'))
  expect(document.querySelector('ark-steps-list')).toHaveAttribute('aria-orientation', 'vertical')
  expect(screen.getByRole('tab', { name: 'First' })).toHaveAttribute('data-orientation', 'vertical')
})
