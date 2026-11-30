import { act, fireEvent, render, waitFor } from '@testing-library/react'
import { axe } from 'vitest-axe'
import { Basic } from '../examples/basic.tsx'
import { Horizontal } from '../examples/horizontal.tsx'
import { Nested } from '../examples/nested.tsx'

const scrollbar = () => document.querySelector('[data-scroll-area-scrollbar]')
const thumb = () => document.querySelector('[data-scroll-area-thumb]')
const viewports = () => Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-area-viewport]'))

const setSize = (element: Element, size: Record<string, number>) => {
  for (const [key, value] of Object.entries(size)) {
    Object.defineProperty(element, key, { configurable: true, value })
  }
}

const scroll = (viewport: Element, size: Record<string, number>) => {
  setSize(viewport, size)
  fireEvent.scroll(viewport)
}

describe('ScrollArea', () => {
  it('should have no a11y violations', async () => {
    const { container } = await act(async () => render(<Basic />))
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should mark the vertical scrollbar as overflowing when content is taller than the viewport', async () => {
    render(<Basic />)
    const [viewport] = viewports()
    expect(viewport).not.toHaveAttribute('tabindex')

    scroll(viewport, { scrollHeight: 400, clientHeight: 200, scrollWidth: 300, clientWidth: 300 })

    await waitFor(() => expect(scrollbar()).toHaveAttribute('data-overflow-y', ''))
    expect(scrollbar()).toHaveAttribute('data-orientation', 'vertical')
    expect(scrollbar()).not.toHaveAttribute('data-overflow-x')
    expect(thumb()).toHaveAttribute('data-orientation', 'vertical')
    expect(viewport).toHaveAttribute('tabindex', '0')
  })

  it('should mark the horizontal scrollbar as overflowing when content is wider than the viewport', async () => {
    render(<Horizontal />)
    const [viewport] = viewports()

    scroll(viewport, { scrollHeight: 200, clientHeight: 200, scrollWidth: 600, clientWidth: 300 })

    await waitFor(() => expect(scrollbar()).toHaveAttribute('data-overflow-x', ''))
    expect(scrollbar()).not.toHaveAttribute('data-overflow-y')
    expect(thumb()).toHaveAttribute('data-orientation', 'horizontal')
  })

  it('should track the scroll position of nested scroll areas separately', async () => {
    render(<Nested />)
    const [outer, inner] = viewports()
    setSize(outer, { scrollHeight: 400, clientHeight: 200, scrollTop: 0 })

    scroll(inner, { scrollHeight: 400, clientHeight: 100, scrollTop: 300 })

    await waitFor(() => expect(inner).toHaveAttribute('data-at-bottom', ''))
    expect(inner).not.toHaveAttribute('data-at-top')
    expect(outer).toHaveAttribute('data-at-top', '')
    expect(outer).not.toHaveAttribute('data-at-bottom')

    scroll(outer, { scrollHeight: 400, clientHeight: 200, scrollTop: 200 })
    scroll(inner, { scrollHeight: 400, clientHeight: 100, scrollTop: 0 })

    await waitFor(() => expect(outer).toHaveAttribute('data-at-bottom', ''))
    expect(outer).not.toHaveAttribute('data-at-top')
    await waitFor(() => expect(inner).toHaveAttribute('data-at-top', ''))
    expect(inner).not.toHaveAttribute('data-at-bottom')
  })
})
