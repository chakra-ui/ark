import { render, screen, waitFor } from '@testing-library/svelte'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import WithSegmentGroup from './examples/with-segment-group.svelte'

const radio = (name: string) => screen.getByRole('radio', { name })
const press = async (key: string, focused: () => HTMLElement) => {
  await userEvent.keyboard(key)
  await waitFor(() => expect(focused()).toHaveFocus())
}

describe('Toolbar / SegmentGroup', () => {
  it('should move through the segments with arrow keys without selecting them', async () => {
    render(WithSegmentGroup)
    await userEvent.tab()
    await waitFor(() => expect(screen.getByRole('button', { name: 'Filter' })).toHaveFocus())

    await press('{ArrowRight}', () => screen.getByRole('button', { name: 'Sort' }))
    await press('{ArrowRight}', () => radio('List'))
    await press('{ArrowRight}', () => radio('Board'))
    await press('{ArrowRight}', () => radio('Calendar'))
    expect(radio('Board')).toHaveAttribute('aria-checked', 'true')

    await press('{ArrowRight}', () => screen.getByRole('button', { name: 'Share' }))
    await press('{ArrowLeft}', () => radio('Calendar'))
    await userEvent.keyboard(' ')
    await waitFor(() => expect(radio('Calendar')).toHaveAttribute('aria-checked', 'true'))
    expect(screen.getByText('Showing tasks as a calendar')).toBeInTheDocument()
  })

  it('should keep a single tab stop', async () => {
    render(WithSegmentGroup)
    await userEvent.tab()
    await press('{ArrowRight}', () => screen.getByRole('button', { name: 'Sort' }))
    await press('{ArrowRight}', () => radio('List'))

    const toolbar = screen.getByRole('toolbar')
    expect(toolbar.querySelectorAll('[tabindex="0"]')).toHaveLength(1)
    expect(radio('List')).toHaveAttribute('tabindex', '0')
    expect(radio('Board')).toHaveAttribute('tabindex', '-1')

    await press('{End}', () => screen.getByRole('button', { name: 'Share' }))
    expect(toolbar.querySelectorAll('[tabindex="0"]')).toHaveLength(1)
  })
})
