import { render, screen, waitFor } from '@solidjs/testing-library'
import user from '@testing-library/user-event'
import { ComponentUnderTest } from './basic.tsx'
import { ComponentUnderTest as ComposedComponentUnderTest } from './composed.tsx'

describe('Toast', () => {
  it('should show and hide a toast message', async () => {
    render(() => <ComponentUnderTest />)
    await user.click(screen.getByText('Create Toast'))

    await waitFor(() => expect(screen.queryByText('Title')).toBeVisible())
    await waitFor(() => expect(screen.queryByText('Description')).toBeVisible())
    await user.click(screen.getByText('Close'))

    await waitFor(() => expect(screen.queryByText('Title')).not.toBeInTheDocument())
    await waitFor(() => expect(screen.queryByText('Description')).not.toBeInTheDocument())
  })

  it('should render the ghosts inside the root by default', async () => {
    render(() => <ComponentUnderTest />)

    await user.click(screen.getByText('Create Toast'))

    await waitFor(() => expect(document.querySelector('[data-toast-root]')).toBeInTheDocument())
    const root = document.querySelector('[data-toast-root]')
    expect(root?.querySelectorAll('[data-ghost]')).toHaveLength(2)
    expect(root?.firstElementChild).toHaveAttribute('data-ghost', 'before')
    expect(root?.lastElementChild).toHaveAttribute('data-ghost', 'after')
  })

  it.each(['asChild', 'render'] as const)(
    'should render the %s element as the root, with only the ghosts placed in it',
    async (mode) => {
      render(() => <ComposedComponentUnderTest mode={mode} />)

      await user.click(screen.getByText('Create Toast'))

      const root = await screen.findByTestId('custom-root')
      expect(root.tagName).toBe('SECTION')
      expect(root).toHaveAttribute('data-toast-root')
      expect(document.querySelectorAll('[data-toast-root]')).toHaveLength(1)
      expect(document.querySelectorAll('[data-ghost]')).toHaveLength(2)
      expect(root.firstElementChild).toHaveAttribute('data-ghost', 'before')
      expect(root.lastElementChild).toHaveAttribute('data-ghost', 'after')
    },
  )
})
