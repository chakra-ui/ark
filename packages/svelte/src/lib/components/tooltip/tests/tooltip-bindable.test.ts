import { render, screen, waitFor } from '@testing-library/svelte'
import { TooltipModel } from '@zag-js/testing/vitest'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './tooltip-bindable.test.svelte'

describe('Tooltip / bindable', () => {
  it('should write back bind:triggerValue', async () => {
    const { container } = render(ComponentUnderTest)
    const tooltip = new TooltipModel({ element: container })

    await tooltip.hoverTrigger({ value: 'second' })
    await tooltip.seeContent()
    await waitFor(() => expect(screen.getByTestId('trigger')).toHaveTextContent('second'))
  })
})
