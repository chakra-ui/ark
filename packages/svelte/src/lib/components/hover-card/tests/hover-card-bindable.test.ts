import { render, screen, waitFor } from '@testing-library/svelte'
import { HoverCardModel } from '@zag-js/testing/vitest'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './hover-card-bindable.test.svelte'

describe('HoverCard / bindable', () => {
  it('should write back bind:triggerValue', async () => {
    const { container } = render(ComponentUnderTest)
    const hoverCard = new HoverCardModel({ element: container })

    await hoverCard.hoverTrigger({ value: 'second' })
    await hoverCard.seeContent()
    await waitFor(() => expect(screen.getByTestId('trigger')).toHaveTextContent('second'))
  })
})
