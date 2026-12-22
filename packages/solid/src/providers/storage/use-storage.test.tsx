import { render, screen, waitFor } from '@solidjs/testing-library'
import user from '@testing-library/user-event'
import { createLocalStorage, type ValueStorage, useStorage } from './index.tsx'

const Reader = (props: { storage: ValueStorage<string>; label: string }) => {
  const theme = useStorage({ storage: props.storage })
  return (
    <div>
      <output aria-label={props.label}>{theme.value()}</output>
      <button onClick={() => theme.set('dark')}>{`${props.label} dark`}</button>
      <button onClick={() => theme.remove()}>{`${props.label} reset`}</button>
    </div>
  )
}

describe('useStorage', () => {
  beforeEach(() => localStorage.clear())

  it('reads the saved value, or the default when nothing is saved', () => {
    localStorage.setItem('theme-a', 'dark')
    render(() => <Reader storage={createLocalStorage({ key: 'theme-a', defaultValue: 'light' })} label="a" />)
    expect(screen.getByLabelText('a')).toHaveTextContent('dark')

    render(() => <Reader storage={createLocalStorage({ key: 'theme-b', defaultValue: 'light' })} label="b" />)
    expect(screen.getByLabelText('b')).toHaveTextContent('light')
  })

  it('saves a value and updates every component using the same storage', async () => {
    const storage = createLocalStorage({ key: 'theme-shared', defaultValue: 'light' })
    render(() => (
      <>
        <Reader storage={storage} label="one" />
        <Reader storage={createLocalStorage({ key: 'theme-shared', defaultValue: 'light' })} label="two" />
      </>
    ))

    await user.click(screen.getByRole('button', { name: 'one dark' }))
    await waitFor(() => expect(screen.getByLabelText('one')).toHaveTextContent('dark'))
    expect(screen.getByLabelText('two')).toHaveTextContent('dark')
    expect(localStorage.getItem('theme-shared')).toBe('dark')

    await user.click(screen.getByRole('button', { name: 'two reset' }))
    await waitFor(() => expect(screen.getByLabelText('one')).toHaveTextContent('light'))
    expect(localStorage.getItem('theme-shared')).toBeNull()
  })

  it('follows changes made in another tab', async () => {
    render(() => <Reader storage={createLocalStorage({ key: 'theme-tab', defaultValue: 'light' })} label="tab" />)
    await waitFor(() => expect(screen.getByLabelText('tab')).toHaveTextContent('light'))

    localStorage.setItem('theme-tab', 'dark')
    window.dispatchEvent(new StorageEvent('storage', { key: 'theme-tab', storageArea: localStorage }))
    await waitFor(() => expect(screen.getByLabelText('tab')).toHaveTextContent('dark'))
  })
})
