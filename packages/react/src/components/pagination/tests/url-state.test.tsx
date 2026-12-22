import { act, render, screen } from '@testing-library/react'
import user from '@testing-library/user-event'
import { UrlState } from '../examples/url-state.tsx'

const firstOrder = () => document.querySelector('tbody td')?.textContent

describe('Pagination / UrlState', () => {
  beforeEach(() => window.history.replaceState(null, '', '/'))

  it('should start on the page in the URL', () => {
    window.history.replaceState(null, '', '/?page=3')
    render(<UrlState />)
    expect(firstOrder()).toBe('#10460')
    expect(screen.getByRole('button', { name: /page 3/i })).toHaveAttribute('aria-current', 'page')
  })

  it('should write the page to the URL and follow the back button', async () => {
    render(<UrlState />)
    expect(firstOrder()).toBe('#10480')

    await user.click(screen.getByRole('button', { name: /page 2/i }))
    expect(window.location.search).toBe('?page=2')
    expect(firstOrder()).toBe('#10470')

    act(() => {
      window.history.replaceState(null, '', '/?page=1')
      window.dispatchEvent(new PopStateEvent('popstate'))
    })
    expect(firstOrder()).toBe('#10480')
  })
})
