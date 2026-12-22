import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import { createLocalStorage, type ValueStorage, useStorage } from './index.ts'

const Reader = (props: { storage: ValueStorage<string>; serverValue?: string; label: string }) => {
  const theme = useStorage({ storage: props.storage, serverValue: props.serverValue })
  return (
    <div>
      <output aria-label={props.label}>{theme.value}</output>
      <button onClick={() => theme.set('dark')}>{`${props.label} dark`}</button>
      <button onClick={() => theme.remove()}>{`${props.label} reset`}</button>
    </div>
  )
}

describe('useStorage', () => {
  beforeEach(() => localStorage.clear())

  it('reads the saved value, or the default when nothing is saved', () => {
    localStorage.setItem('theme-a', 'dark')
    render(<Reader storage={createLocalStorage({ key: 'theme-a', defaultValue: 'light' })} label="a" />)
    expect(screen.getByLabelText('a')).toHaveTextContent('dark')

    render(<Reader storage={createLocalStorage({ key: 'theme-b', defaultValue: 'light' })} label="b" />)
    expect(screen.getByLabelText('b')).toHaveTextContent('light')
  })

  it('saves a value and updates every component using the same storage', async () => {
    const storage = createLocalStorage({ key: 'theme-shared', defaultValue: 'light' })
    render(
      <>
        <Reader storage={storage} label="one" />
        <Reader storage={createLocalStorage({ key: 'theme-shared', defaultValue: 'light' })} label="two" />
      </>,
    )

    await userEvent.click(screen.getByRole('button', { name: 'one dark' }))
    expect(screen.getByLabelText('one')).toHaveTextContent('dark')
    expect(screen.getByLabelText('two')).toHaveTextContent('dark')
    expect(localStorage.getItem('theme-shared')).toBe('dark')

    await userEvent.click(screen.getByRole('button', { name: 'two reset' }))
    expect(screen.getByLabelText('one')).toHaveTextContent('light')
    expect(localStorage.getItem('theme-shared')).toBeNull()
  })

  it('follows changes made in another tab', () => {
    render(<Reader storage={createLocalStorage({ key: 'theme-tab', defaultValue: 'light' })} label="tab" />)

    act(() => {
      localStorage.setItem('theme-tab', 'dark')
      window.dispatchEvent(new StorageEvent('storage', { key: 'theme-tab', storageArea: localStorage }))
    })
    expect(screen.getByLabelText('tab')).toHaveTextContent('dark')
  })

  it('renders the server value on the server', () => {
    const storage = createLocalStorage({ key: 'theme-ssr', defaultValue: 'light' })
    expect(renderToString(<Reader storage={storage} label="ssr" serverValue="dim" />)).toContain('dim')
    expect(renderToString(<Reader storage={storage} label="ssr" />)).toContain('light')
  })
})
