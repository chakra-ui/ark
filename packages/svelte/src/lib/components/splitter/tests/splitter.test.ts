import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import PixelSizes from '../examples/pixel-sizes.svelte'
import BoundSize from './bound-size.svelte'

let groupWidth = 770
const observers = new Set<TestResizeObserver>()

class TestResizeObserver {
  targets = new Set<Element>()
  constructor(private callback: ResizeObserverCallback) {
    observers.add(this)
  }
  observe(target: Element) {
    this.targets.add(target)
  }
  unobserve(target: Element) {
    this.targets.delete(target)
  }
  disconnect() {
    observers.delete(this)
  }
  notify() {
    const entries = [...this.targets].map((target) => {
      const size = [{ inlineSize: groupWidth, blockSize: 300 }]
      return { target, borderBoxSize: size, contentBoxSize: size, contentRect: target.getBoundingClientRect() }
    })
    this.callback(entries as unknown as ResizeObserverEntry[], this as unknown as ResizeObserver)
  }
}

const resizeGroup = (width: number) => {
  groupWidth = width
  for (const observer of observers) observer.notify()
}

const grow = (el: HTMLElement) => Number.parseFloat(el.style.flexGrow) || 0

const filesWidth = () => {
  const panel = document.querySelector<HTMLElement>('[data-splitter-panel]')!
  return Math.round(panel.getBoundingClientRect().width)
}

describe('Splitter', () => {
  beforeEach(() => {
    vi.stubGlobal('ResizeObserver', TestResizeObserver)
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      if (!this.matches('[data-splitter-panel]')) return new DOMRect(0, 0, groupWidth, 300)
      const panels = [...(this.parentElement?.children ?? [this])].filter((el) => el.matches('[data-splitter-panel]'))
      const total = panels.reduce((sum, el) => sum + grow(el as HTMLElement), 0)
      return new DOMRect(0, 0, total ? (groupWidth * grow(this)) / total : groupWidth / panels.length, 300)
    })
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    observers.clear()
  })

  it('keeps a pixel-sized panel at its width when the group shrinks and grows again', async () => {
    groupWidth = 770
    render(PixelSizes)
    await waitFor(() => expect(filesWidth()).toBe(220))

    resizeGroup(520)
    await waitFor(() => expect(filesWidth()).toBe(220))

    resizeGroup(970)
    await waitFor(() => expect(filesWidth()).toBe(220))
  })

  it('writes the new sizes back to a bound value', async () => {
    render(BoundSize)
    screen.getByRole('separator', { name: 'Resize' }).focus()
    await user.keyboard('{ArrowRight}')
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('51, 49'))
  })
})
