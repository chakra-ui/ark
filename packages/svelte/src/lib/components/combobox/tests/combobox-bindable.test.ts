import { render, screen, waitFor } from '@testing-library/svelte'
import { ComboboxModel } from '@zag-js/testing/vitest'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './combobox-bindable.test.svelte'

describe('Combobox / bindable', () => {
  it('should write back bind:highlightedValue', async () => {
    const { container } = render(ComponentUnderTest)
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })
    await combobox.clickInput()
    await combobox.pressKey('ArrowDown')
    await combobox.seeItemIsHighlighted('React')
    await waitFor(() => expect(screen.getByTestId('highlighted')).not.toHaveTextContent('null'))
  })
})
