import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import AnimatedTriggers from '../examples/animated-triggers.svelte'

describe('HoverCard.Viewport', () => {
  it('should show the content of the active trigger inside the viewport', async () => {
    render(AnimatedTriggers)

    await user.hover(screen.getByRole('link', { name: '@sarah_chen' }))
    const sarah = screen.getByText('Sarah Chen')
    await waitFor(() => expect(sarah).toBeVisible(), { timeout: 2000 })
    expect(sarah.closest('[data-hover-card-viewport]')).toBeInTheDocument()

    await user.hover(screen.getByRole('link', { name: '@alex_r' }))
    await waitFor(() => expect(screen.getByText('Alex Rivera')).toBeVisible(), { timeout: 2000 })
    await waitFor(() => expect(sarah).not.toBeVisible())
  })
})
