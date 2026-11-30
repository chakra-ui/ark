import { render, waitFor } from '@testing-library/svelte'
import { axe } from 'vitest-axe'
import BasicExample from '../examples/basic.svelte'
import HorizontalExample from '../examples/horizontal.svelte'
import NestedExample from '../examples/nested.svelte'

const setSize = (element: Element, size: Record<string, number>) => {
  for (const [key, value] of Object.entries(size)) {
    Object.defineProperty(element, key, { configurable: true, value })
  }
}

const scroll = (viewport: Element, size: Record<string, number>) => {
  setSize(viewport, size)
  viewport.dispatchEvent(new Event('scroll'))
}

describe('ScrollArea', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(BasicExample)

    expect(await axe(container)).toHaveNoViolations()
  })

  it('should mark the vertical scrollbar as overflowing when content is taller than the viewport', async () => {
    const { container } = render(BasicExample)
    const viewport = container.querySelector('[data-scroll-area-viewport]')!
    const scrollbar = container.querySelector('[data-scroll-area-scrollbar]')!

    expect(scrollbar).not.toHaveAttribute('data-overflow-y')

    scroll(viewport, { scrollHeight: 400, clientHeight: 200, scrollWidth: 300, clientWidth: 300 })

    await waitFor(() => expect(scrollbar).toHaveAttribute('data-overflow-y', ''))
    expect(scrollbar).toHaveAttribute('data-orientation', 'vertical')
    expect(scrollbar).not.toHaveAttribute('data-overflow-x')
    expect(container.querySelector('[data-scroll-area-thumb]')).toHaveAttribute('data-orientation', 'vertical')
    expect(viewport).toHaveAttribute('tabindex', '0')
  })

  it('should mark the horizontal scrollbar as overflowing when content is wider than the viewport', async () => {
    const { container } = render(HorizontalExample)
    const viewport = container.querySelector('[data-scroll-area-viewport]')!
    const scrollbar = container.querySelector('[data-scroll-area-scrollbar]')!

    expect(scrollbar).not.toHaveAttribute('data-overflow-x')

    scroll(viewport, { scrollHeight: 200, clientHeight: 200, scrollWidth: 600, clientWidth: 300 })

    await waitFor(() => expect(scrollbar).toHaveAttribute('data-overflow-x', ''))
    expect(scrollbar).not.toHaveAttribute('data-overflow-y')
    expect(container.querySelector('[data-scroll-area-thumb]')).toHaveAttribute('data-orientation', 'horizontal')
  })

  it('should track the scroll position of nested scroll areas separately', async () => {
    const { container } = render(NestedExample)
    const [outer, inner] = container.querySelectorAll('[data-scroll-area-viewport]')
    setSize(outer, { scrollHeight: 400, clientHeight: 200, scrollTop: 0 })

    expect(inner).not.toHaveAttribute('data-at-bottom')

    scroll(inner, { scrollHeight: 400, clientHeight: 100, scrollTop: 300 })

    await waitFor(() => expect(inner).toHaveAttribute('data-at-bottom', ''))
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
