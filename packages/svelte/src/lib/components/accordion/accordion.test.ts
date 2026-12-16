import { render, screen } from '@testing-library/svelte'
import { AccordionModel } from '@zag-js/testing/vitest'
import { axe } from 'vitest-axe'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './examples/basic.svelte'

describe('Accordion', () => {
  it('should have no accessibility violations', async () => {
    const { container } = render(ComponentUnderTest)
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('should render accordion items', async () => {
    render(ComponentUnderTest)
    expect(screen.getByText('What is Ark UI?')).toBeInTheDocument()
    expect(screen.getByText('How to get started?')).toBeInTheDocument()
  })

  it('should show default expanded item', async () => {
    const { container } = render(ComponentUnderTest)
    const accordion = new AccordionModel({ element: container })

    // Ark UI is open by default
    await accordion.seeContent('What is Ark UI?')
    expect(screen.getByText('A headless component library for building accessible web apps.')).toBeVisible()

    // Getting started should be closed
    await accordion.dontSeeContent('How to get started?')
    expect(screen.getByText('Install the package and import the components you need.')).not.toBeVisible()
  })

  it('should open an item with the keyboard and close the open one', async () => {
    const { container } = render(ComponentUnderTest)
    const accordion = new AccordionModel({ element: container, interactionType: 'keyboard' })

    await accordion.clickTrigger('How to get started?')

    await accordion.seeContent('How to get started?')
    await accordion.seeTriggerIsFocused('How to get started?')
    await accordion.dontSeeContent('What is Ark UI?')
  })
})
