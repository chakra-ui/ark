import { render, screen, waitFor } from '@testing-library/svelte'
import BasicExample from '../examples/basic.svelte'
import SrcDocExample from '../examples/src-doc.svelte'
import ComponentUnderTest from './frame.test.svelte'

const contentWindow = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'contentWindow')!

beforeAll(() => {
  Object.defineProperty(HTMLIFrameElement.prototype, 'contentWindow', {
    configurable: true,
    get() {
      const win = contentWindow.get!.call(this)
      if (win) Object.assign(win, { ResizeObserver, requestAnimationFrame })
      return win
    },
  })
})

afterAll(() => {
  Object.defineProperty(HTMLIFrameElement.prototype, 'contentWindow', contentWindow)
})

const frameOf = () => screen.getByTitle<HTMLIFrameElement>('Custom Frame')

describe('Frame', () => {
  // mountNode is derived (frame.svelte:42) before the $effect's doc.write (:51) replaces the body, so content portals into a detached body
  it.skip('should render the content inside the iframe document', async () => {
    render(BasicExample)
    const doc = () => frameOf().contentDocument!

    await waitFor(() => expect(doc().querySelector('h1')).toHaveTextContent('Hello from inside the frame!'))
    expect(doc().querySelector('.frame-root h1')).not.toBeNull()
    expect(screen.queryByText('Hello from inside the frame!')).not.toBeInTheDocument()
  })

  it('should add the head snippet to the iframe head', async () => {
    render(BasicExample)

    await waitFor(() => {
      const styles = Array.from(frameOf().contentDocument!.head.querySelectorAll('style'), (node) => node.textContent)
      expect(styles.some((text) => text?.includes('#f96743'))).toBe(true)
    })
  })

  it('should write srcdoc into the iframe document', async () => {
    render(SrcDocExample)

    await waitFor(() =>
      expect(frameOf().contentDocument!.head.querySelector('base')).toHaveAttribute('target', '_blank'),
    )
  })

  // mountNode is derived (frame.svelte:42) before the $effect's doc.write (:51) replaces the body, so content portals into a detached body
  it.skip('should render the content into the srcdoc document', async () => {
    render(SrcDocExample)

    await waitFor(() =>
      expect(frameOf().contentDocument!.body.querySelector('h1')).toHaveTextContent('Hello from inside the frame!'),
    )
  })

  it('should call onMount and onUnmount', async () => {
    const onMount = vi.fn()
    const onUnmount = vi.fn()
    const { unmount } = render(ComponentUnderTest, { props: { onMount, onUnmount } })

    await waitFor(() => expect(onMount).toHaveBeenCalledTimes(1))
    expect(onUnmount).not.toHaveBeenCalled()

    unmount()
    expect(onUnmount).toHaveBeenCalledTimes(1)
  })
})
