import { render, screen, waitFor } from '@testing-library/svelte'
import { describe, expect, it, vi } from 'vitest'
import ComponentUnderTest from './dialog-nested-in-popover.test.svelte'
import WithRootProvider from './dialog-nested-in-popover-provider.test.svelte'

describe('Dialog / nested in a popover', () => {
  it('should close with its parent popover when opened without a trigger', async () => {
    const onDialogOpenChange = vi.fn()
    const { rerender } = render(ComponentUnderTest, { props: { popoverOpen: true, onDialogOpenChange } })
    expect(await screen.findByRole('dialog', { name: 'Nested dialog' })).toBeVisible()

    await rerender({ popoverOpen: false, onDialogOpenChange })

    await waitFor(() =>
      expect(onDialogOpenChange).toHaveBeenCalledWith(expect.objectContaining({ open: false, reason: 'parent-close' })),
    )
  })

  it('should close with a parent popover rendered by RootProvider', async () => {
    const onDialogOpenChange = vi.fn()
    const { rerender } = render(WithRootProvider, { props: { popoverOpen: true, onDialogOpenChange } })
    expect(await screen.findByRole('dialog', { name: 'Nested dialog' })).toBeVisible()

    await rerender({ popoverOpen: false, onDialogOpenChange })

    await waitFor(() =>
      expect(onDialogOpenChange).toHaveBeenCalledWith(expect.objectContaining({ open: false, reason: 'parent-close' })),
    )
  })
})
