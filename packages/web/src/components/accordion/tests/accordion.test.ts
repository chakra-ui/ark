import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'
import { AccordionModel } from '@zag-js/testing/vitest'

import { mount as Basic } from '../examples/basic.js'
import { mount as Collapsible } from '../examples/collapsible.js'
import { mount as Controlled } from '../examples/controlled.js'
import { mount as Disabled } from '../examples/disabled.js'
import { mount as LazyMount } from '../examples/lazy-mount.js'
import { mount as Multiple } from '../examples/multiple.js'
import { mount } from '../../../test-utils.js'

const user = userEvent.setup()

const trigger = (name: string) => screen.getByRole('button', { name })

const settle = () => new Promise((resolve) => setTimeout(resolve, 50))

const first = 'What is Ark UI?'
const second = 'How to get started?'
const third = 'Who maintains this project?'

test('opens the item named in default-value and keeps the others closed', async () => {
  const accordion = new AccordionModel({ element: mount(Basic) })

  await accordion.seeContent(first)
  await accordion.dontSeeContent(second)
  expect(screen.getByText(/headless component library/)).toBeVisible()
  expect(screen.getByText(/Install the package/)).not.toBeVisible()
})

test('opening an item closes the open one and the open item stays open when clicked again', async () => {
  const accordion = new AccordionModel({ element: mount(Basic) })
  await accordion.seeContent(first)

  await accordion.clickTrigger(second)

  await accordion.seeContent(second)
  await accordion.dontSeeContent(first)

  await accordion.clickTrigger(second)
  await settle()

  await accordion.seeContent(second)
})

test('a collapsible accordion closes the open item when it is clicked', async () => {
  const accordion = new AccordionModel({ element: mount(Collapsible) })
  await accordion.seeContent(first)

  await accordion.clickTrigger(first)

  await accordion.dontSeeContent(first)
})

test('a collapsible accordion toggles the focused item with the keyboard', async () => {
  const accordion = new AccordionModel({ element: mount(Collapsible), interactionType: 'keyboard' })
  await accordion.seeContent(first)

  await accordion.clickTrigger(first)
  await accordion.dontSeeContent(first)
  await accordion.seeTriggerIsFocused(first)

  await accordion.clickTrigger(first)
  await accordion.seeContent(first)
})

test('a multiple accordion keeps every opened item open', async () => {
  const accordion = new AccordionModel({ element: mount(Multiple) })
  await accordion.seeContent(first)

  await accordion.clickTrigger(second)

  await accordion.seeContent(second)
  await accordion.seeContent(first)
})

test('a disabled item does not open', async () => {
  const accordion = new AccordionModel({ element: mount(Disabled) })
  await accordion.seeTriggerIsDisabled(second)

  await user.click(trigger(second))
  await settle()

  await accordion.dontSeeContent(second)
  await accordion.seeContent(first)
})

test('a controlled accordion reports the opened item through valuechange', async () => {
  const accordion = new AccordionModel({ element: mount(Controlled) })
  const root = document.querySelector('ark-accordion')!
  await accordion.dontSeeContent(first)

  await accordion.clickTrigger(third)

  await waitFor(() => expect(document.querySelector('output')).toHaveTextContent('value: maintainers'))
  await accordion.seeContent(third)

  root.setAttribute('value', 'ark-ui')

  await accordion.seeContent(first)
  await accordion.dontSeeContent(third)
})

test('Tab moves focus between triggers and arrow keys do not', async () => {
  const accordion = new AccordionModel({ element: mount(Basic) })
  await accordion.seeContent(first)

  await accordion.pressKey('Tab')
  await accordion.seeTriggerIsFocused(first)

  await accordion.pressKey('Tab')
  await accordion.seeTriggerIsFocused(second)

  await accordion.pressKey('ArrowDown')
  await settle()
  await accordion.seeTriggerIsFocused(second)
})

test('lazy content mounts when its item opens and unmounts when it closes', async () => {
  const accordion = new AccordionModel({ element: mount(LazyMount) })
  await accordion.dontSeeContent(first)
  expect(screen.queryByText(/headless component library/)).not.toBeInTheDocument()
  expect(trigger(first)).not.toHaveAttribute('aria-controls')

  await accordion.clickTrigger(first)

  await accordion.seeContent(first)
  expect(screen.getByText(/headless component library/)).toBeVisible()
  await waitFor(() =>
    expect(trigger(first)).toHaveAttribute('aria-controls', document.querySelector('ark-accordion-item-content')!.id),
  )

  await accordion.clickTrigger(first)

  await waitFor(() => expect(screen.queryByText(/headless component library/)).not.toBeInTheDocument())
  expect(trigger(first)).not.toHaveAttribute('aria-controls')
})
