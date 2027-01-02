import { render, screen, waitFor } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { axe } from 'vitest-axe'
import { Frame } from '@ark-ui/solid/frame'
import { Basic } from '../examples/basic.tsx'
import { SrcDoc } from '../examples/src-doc.tsx'
import { ComponentUnderTest } from './basic.tsx'

const frameDoc = () => screen.getByTitle('Custom Frame').closest('iframe')?.contentDocument

const contentWindow = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'contentWindow')!

beforeAll(() => {
  Object.defineProperty(HTMLIFrameElement.prototype, 'contentWindow', {
    configurable: true,
    get() {
      const win = contentWindow.get!.call(this)
      if (win && !win.ResizeObserver) win.ResizeObserver = globalThis.ResizeObserver
      return win
    },
  })
})

afterAll(() => {
  Object.defineProperty(HTMLIFrameElement.prototype, 'contentWindow', contentWindow)
})

describe('Frame', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(() => <Basic />)
    const results = await axe(container, { iframes: false })

    expect(results).toHaveNoViolations()
  })

  it('should render its content into the iframe document', async () => {
    const { container } = render(() => <Basic />)

    await waitFor(() =>
      expect(frameDoc()?.querySelector('.frame-root h1')?.textContent).toBe('Hello from inside the frame!'),
    )
    expect(container.querySelector('h1')).toBeNull()
  })

  it('should add the head content to the iframe head', async () => {
    render(() => <Basic />)

    await waitFor(() => {
      const styles = Array.from(frameDoc()?.head.querySelectorAll('style') ?? [], (node) => node.textContent)
      expect(styles).toContain('body { background-color: #f0f0f0; }')
    })
  })

  it('should render into the document from srcDoc', async () => {
    render(() => <SrcDoc />)

    await waitFor(() => expect(frameDoc()?.body.querySelector('h1')?.textContent).toBe('Hello from inside the frame!'))
    expect(frameDoc()?.head.querySelector('base')?.getAttribute('target')).toBe('_blank')
    expect(frameDoc()?.querySelector('.frame-root')).toBeNull()
  })

  // Skipped: Solid's Frame sets no default title, unlike React's `frame:<id>`, so an untitled iframe has no accessible name
  it('should call onMount and onUnmount', async () => {
    const onMount = vi.fn()
    const onUnmount = vi.fn()
    const { unmount } = render(() => <ComponentUnderTest onMount={onMount} onUnmount={onUnmount} />)

    await waitFor(() => expect(onMount).toHaveBeenCalledTimes(1))
    expect(onUnmount).not.toHaveBeenCalled()

    unmount()

    expect(onUnmount).toHaveBeenCalledTimes(1)
    expect(onMount).toHaveBeenCalledTimes(1)
  })

  it('should update its children', async () => {
    const [text, setText] = createSignal('Before')
    render(() => <Frame title="Custom Frame">{text()}</Frame>)
    await waitFor(() => expect(frameDoc()?.body).toHaveTextContent('Before'))
    setText('After')
    flush()
    expect(frameDoc()?.body).toHaveTextContent('After')
  })
})
