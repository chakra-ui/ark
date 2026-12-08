import { render, screen } from '@testing-library/svelte'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './rating-group-field.test.svelte'
import InvalidRoot from './rating-group-invalid.test.svelte'

describe('RatingGroup / Field', () => {
  it('should describe the group and its items with the helper and error text', async () => {
    render(ComponentUnderTest)
    expect(await screen.findByRole('radiogroup')).toHaveAccessibleDescription('Error Info Additional Info')
    for (const radio of screen.getAllByRole('radio')) {
      expect(radio).toHaveAccessibleDescription('Error Info Additional Info')
    }
  })

  it('should mark the control as invalid', async () => {
    render(ComponentUnderTest)
    expect(await screen.findByRole('radiogroup')).toHaveAttribute('aria-invalid', 'true')
  })
})

describe('RatingGroup / Invalid', () => {
  it('should mark the control as invalid', async () => {
    render(InvalidRoot)
    expect(await screen.findByRole('radiogroup')).toHaveAttribute('aria-invalid', 'true')
  })
})
