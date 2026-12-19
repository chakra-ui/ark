import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import AnimatedTriggers from '../examples/animated-triggers.svelte'

describe('Menu.Viewport', () => {
  it('should show the content of the active trigger inside the viewport', async () => {
    render(AnimatedTriggers)

    await user.click(screen.getByRole('button', { name: 'File' }))
    const newFile = screen.getByRole('menuitem', { name: 'New file' })
    await waitFor(() => expect(newFile).toBeVisible())
    expect(newFile.closest('[data-menu-viewport]')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Edit' }))
    await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Undo' })).toBeVisible())
    await waitFor(() => expect(newFile).not.toBeVisible())
  })
})
