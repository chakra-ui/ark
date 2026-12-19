import { act, render, screen, waitFor } from '@testing-library/react'
import user from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { ComponentUnderTest } from './basic.tsx'

describe('Autocomplete', () => {
  it('should have no a11y violations', async () => {
    const { container } = await act(async () => render(<ComponentUnderTest />))
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should filter suggestions as the user types', async () => {
    render(<ComponentUnderTest />)
    const input = screen.getByRole('combobox', { name: 'Framework' })

    await user.type(input, 's')

    await waitFor(() => expect(screen.getByRole('option', { name: 'Solid' })).toBeVisible())
    expect(screen.getByRole('option', { name: 'Svelte' })).toBeVisible()
    expect(screen.queryByRole('option', { name: 'React' })).not.toBeInTheDocument()
  })

  it('should write the chosen suggestion into the input', async () => {
    const onValueChange = vi.fn()
    render(<ComponentUnderTest onValueChange={onValueChange} />)
    const input = screen.getByRole('combobox', { name: 'Framework' })

    await user.type(input, 'vu')
    await waitFor(() => expect(screen.getByRole('option', { name: 'Vue' })).toBeVisible())
    await user.keyboard('{ArrowDown}{Enter}')

    await waitFor(() => expect(input).toHaveValue('Vue'))
    expect(onValueChange).toHaveBeenLastCalledWith(expect.objectContaining({ value: 'Vue' }))
  })

  it('should keep text that matches no suggestion', async () => {
    render(<ComponentUnderTest />)
    const input = screen.getByRole('combobox', { name: 'Framework' })

    await user.type(input, 'Angular')
    await waitFor(() => expect(screen.getByText('No results')).toBeVisible())
    await user.keyboard('{Escape}')
    await user.tab()

    expect(input).toHaveValue('Angular')
  })

  it('should clear the text with the clear trigger', async () => {
    render(<ComponentUnderTest defaultValue="Solid" />)
    const input = screen.getByRole('combobox', { name: 'Framework' })
    expect(input).toHaveValue('Solid')

    await user.click(screen.getByRole('button', { name: /clear/i }))

    await waitFor(() => expect(input).toHaveValue(''))
  })

  it('should reflect the mode in aria-autocomplete', async () => {
    render(<ComponentUnderTest mode="both" />)
    expect(screen.getByRole('combobox', { name: 'Framework' })).toHaveAttribute('aria-autocomplete', 'both')
  })
})
