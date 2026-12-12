import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './editable-bindable.test.svelte'

describe('Editable / bindable', () => {
  it('should write back bind:editingValue', async () => {
    render(ComponentUnderTest)
    await user.click(screen.getByText('Edit'))
    await waitFor(() => expect(screen.getByTestId('editing')).toHaveTextContent(/^$/))
    expect(screen.getByTestId('editing')).not.toHaveTextContent('null')
  })

  it('should leave edit mode when the bound editingValue is set to null', async () => {
    render(ComponentUnderTest)
    await user.click(screen.getByText('Edit'))
    await waitFor(() => expect(screen.getByRole('textbox')).toBeVisible())

    await user.click(screen.getByRole('button', { name: 'stop' }))
    await waitFor(() => expect(screen.getByTestId('editing')).toHaveTextContent('null'))
    await waitFor(() => expect(screen.getByRole('textbox', { hidden: true })).not.toBeVisible())
  })
})
