import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { createLocalStorage } from '../index.ts'
import ThemePair from './theme-pair.svelte'
import ThemeReader from './theme-reader.svelte'

describe('useStorage', () => {
  beforeEach(() => localStorage.clear())

  it('reads the saved value, or the default when nothing is saved', () => {
    localStorage.setItem('theme-a', 'dark')
    render(ThemeReader, {
      props: { storage: createLocalStorage({ key: 'theme-a', defaultValue: 'light' }), label: 'a' },
    })
    expect(screen.getByLabelText('a')).toHaveTextContent('dark')

    render(ThemeReader, {
      props: { storage: createLocalStorage({ key: 'theme-b', defaultValue: 'light' }), label: 'b' },
    })
    expect(screen.getByLabelText('b')).toHaveTextContent('light')
  })

  it('saves a value and updates every component using the same storage', async () => {
    render(ThemePair)

    await user.click(screen.getByRole('button', { name: 'one dark' }))
    await waitFor(() => expect(screen.getByLabelText('one')).toHaveTextContent('dark'))
    expect(screen.getByLabelText('two')).toHaveTextContent('dark')
    expect(localStorage.getItem('theme-shared')).toBe('dark')

    await user.click(screen.getByRole('button', { name: 'two reset' }))
    await waitFor(() => expect(screen.getByLabelText('one')).toHaveTextContent('light'))
    expect(localStorage.getItem('theme-shared')).toBeNull()
  })

  it('follows changes made in another tab', async () => {
    render(ThemeReader, {
      props: { storage: createLocalStorage({ key: 'theme-tab', defaultValue: 'light' }), label: 'tab' },
    })

    localStorage.setItem('theme-tab', 'dark')
    window.dispatchEvent(new StorageEvent('storage', { key: 'theme-tab', storageArea: localStorage }))
    await waitFor(() => expect(screen.getByLabelText('tab')).toHaveTextContent('dark'))
  })
})
