import { render, screen, waitFor } from '@testing-library/react'
import user from '@testing-library/user-event'
import { HighlightMatches } from '../examples/highlight-matches.tsx'
import { LiveShortcuts } from '../examples/live-shortcuts.tsx'

const marks = () => Array.from(document.querySelectorAll('[role="option"] mark'), (mark) => mark.textContent)

describe('Command / HighlightMatches', () => {
  it('should mark the fuzzy-matched characters', async () => {
    render(<HighlightMatches />)
    expect(marks()).toEqual([])

    await user.type(screen.getByRole('combobox'), 'setbil')

    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(1))
    expect(marks()).toEqual(['set', 'bil'])

    await user.keyboard('{Enter}')
    expect(screen.getByText('Opened: src/pages/settings/billing.tsx')).toBeInTheDocument()
  })
})

describe('Command / LiveShortcuts', () => {
  const isOn = (label: string) => screen.getByText(label, { selector: 'span' }).hasAttribute('data-on')

  it('should run a command from its shortcut, even while typing in the palette', async () => {
    render(<LiveShortcuts />)
    expect(isOn('Word wrap')).toBe(false)

    await user.click(screen.getByRole('combobox'))
    await user.keyboard('{Alt>}z{/Alt}')

    await waitFor(() => expect(isOn('Word wrap')).toBe(true))
    expect(screen.getByRole('combobox')).toHaveValue('')
  })

  it('should run a command when selected', async () => {
    render(<LiveShortcuts />)
    await user.type(screen.getByRole('combobox'), 'sidebar{Enter}')
    await waitFor(() => expect(isOn('Sidebar')).toBe(false))
  })
})
