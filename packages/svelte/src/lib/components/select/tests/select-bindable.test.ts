import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { SelectModel } from '@zag-js/testing/vitest'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './select-bindable.test.svelte'

describe('Select / bindable', () => {
  it('should write back bind:open', async () => {
    const { container } = render(ComponentUnderTest)
    await new SelectModel({ element: container, label: 'Framework' }).clickTrigger()
    await waitFor(() => expect(screen.getByTestId('open')).toHaveTextContent('true'))
  })

  it('should close when the bound open is set to false', async () => {
    const { container } = render(ComponentUnderTest)
    const select = new SelectModel({ element: container, label: 'Framework' })
    await select.clickTrigger()
    await select.seeContent()

    await user.click(screen.getByRole('button', { name: 'close' }))
    await waitFor(() => expect(screen.getByTestId('open')).toHaveTextContent('false'))
    await select.dontSeeContent()
  })

  it('should write back bind:highlightedValue', async () => {
    const { container } = render(ComponentUnderTest)
    const select = new SelectModel({ element: container, label: 'Framework' })
    await select.clickTrigger()
    await select.hoverItem('Solid')
    await select.seeItemIsHighlighted('Solid')
    await waitFor(() => expect(screen.getByTestId('highlighted')).toHaveTextContent('Solid'))
  })
})
