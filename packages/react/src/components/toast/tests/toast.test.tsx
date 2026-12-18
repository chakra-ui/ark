import { act, render, screen, waitFor } from '@testing-library/react'
import user from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { ComponentUnderTest as AsChildComponentUnderTest } from './as-child.tsx'
import { ComponentUnderTest } from './basic.tsx'
import { ComponentUnderTest as RenderComponentUnderTest } from './render.tsx'

describe('Toast', () => {
  it('should have no a11y violations', async () => {
    const { container } = await act(async () => render(<ComponentUnderTest />))
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should show and hide a toast message', async () => {
    render(<ComponentUnderTest />)

    await user.click(screen.getByText('Create Toast'))

    await waitFor(() => expect(screen.queryByText('Title')).toBeVisible())
    await waitFor(() => expect(screen.queryByText('Description')).toBeVisible())
    await user.click(screen.getByText('Close'))

    await waitFor(() => expect(screen.queryByText('Title')).not.toBeInTheDocument())
  })

  it('should forward the label to the toast region', () => {
    render(<ComponentUnderTest />)

    const region = screen.getByRole('region')
    expect(region).toHaveAccessibleName(expect.stringContaining('Alerts'))
    expect(region).not.toHaveAttribute('label')
  })

  it('should forward dir to the machine, flipping the placement edge', () => {
    render(<ComponentUnderTest dir="rtl" />)

    const region = screen.getByRole('region')
    expect(region).toHaveAttribute('dir', 'rtl')
    expect(region.style.alignItems).toBe('flex-start')
    expect(region.style.insetInlineStart).not.toBe('')
  })

  it('should forward getRootNode to the machine rather than the region element', async () => {
    const getRootNode = vi.fn(() => document)
    render(<ComponentUnderTest getRootNode={getRootNode} />)

    await user.click(screen.getByText('Create Toast'))

    expect(getRootNode).toHaveBeenCalled()
    expect(screen.getByRole('region')).not.toHaveAttribute('getrootnode')
  })

  it('should render the ghosts inside the root by default', async () => {
    render(<ComponentUnderTest />)

    await user.click(screen.getByText('Create Toast'))

    await waitFor(() => expect(document.querySelector('[data-toast-root]')).toBeInTheDocument())
    const root = document.querySelector('[data-toast-root]')
    expect(root?.querySelectorAll('[data-ghost]')).toHaveLength(2)
    expect(root?.firstElementChild).toHaveAttribute('data-ghost', 'before')
    expect(root?.lastElementChild).toHaveAttribute('data-ghost', 'after')
  })

  it.each([
    ['asChild', AsChildComponentUnderTest],
    ['render', RenderComponentUnderTest],
  ])('should render the %s element as the root, with only the ghosts placed in it', async (_, Component) => {
    render(<Component />)

    await user.click(screen.getByText('Create Toast'))

    const root = await screen.findByTestId('custom-root')
    expect(root.tagName).toBe('SECTION')
    expect(root).toHaveAttribute('data-toast-root')
    expect(root).not.toHaveAttribute('aschild')
    expect(document.querySelectorAll('[data-toast-root]')).toHaveLength(1)
    expect(document.querySelectorAll('[data-ghost]')).toHaveLength(2)
    expect(root.firstElementChild).toHaveAttribute('data-ghost', 'before')
    expect(root.lastElementChild).toHaveAttribute('data-ghost', 'after')
  })
})
