import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import AnimatedTriggers from '../examples/animated-triggers.svelte'

describe('Tooltip.Viewport', () => {
  it('should show the content of the active trigger inside the viewport', async () => {
    render(AnimatedTriggers)

    await user.tab()
    await waitFor(() => expect(screen.getByText('Bold')).toBeVisible())
    expect(screen.getByText('Bold').parentElement).toHaveAttribute('data-tooltip-viewport')

    await user.tab()
    await waitFor(() => expect(screen.getByText('Italic text')).toBeVisible())
    await waitFor(() => expect(screen.getByText('Bold')).not.toBeVisible())
  })
})
