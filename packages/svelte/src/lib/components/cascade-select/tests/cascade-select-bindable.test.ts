import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './cascade-select-bindable.test.svelte'

describe('CascadeSelect / bindable', () => {
  it('should write back bind:open, bind:highlightedValue and bind:value', async () => {
    render(ComponentUnderTest)

    await user.click(screen.getByRole('combobox', { name: 'Category' }))
    await waitFor(() => expect(screen.getByTestId('open')).toHaveTextContent('true'))

    await user.click(screen.getByText('Fruits'))
    await waitFor(() => expect(screen.getByTestId('highlighted')).toHaveTextContent('["fruits"]'))

    await user.click(screen.getByText('Apple'))
    await waitFor(() => expect(screen.getByTestId('value')).toHaveTextContent('[["fruits","apple"]]'))
  })

  it('should show a value set through the binding', async () => {
    render(ComponentUnderTest)

    await user.click(screen.getByRole('button', { name: 'set' }))
    await waitFor(() => expect(screen.getByRole('combobox', { name: 'Category' })).toHaveTextContent('Fruits / Apple'))
  })
})
