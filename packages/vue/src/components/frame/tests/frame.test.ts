import { render, screen, waitFor } from '@testing-library/vue'
import BasicExample from '../examples/basic.vue'
import SrcDocExample from '../examples/src-doc.vue'
import ComponentUnderTest from './frame.test.vue'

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
  it('should render the content inside the iframe document', async () => {
    render(BasicExample)
    const doc = () => frameOf().contentDocument!

    await waitFor(() => expect(doc().querySelector('h1')).toHaveTextContent('Hello from inside the frame!'))
    expect(doc().querySelector('.frame-root h1')).not.toBeNull()
    expect(screen.queryByText('Hello from inside the frame!')).not.toBeInTheDocument()
  })

  it('should add the head slot to the iframe head', async () => {
    render(BasicExample)

    await waitFor(() => {
      const styles = Array.from(frameOf().contentDocument!.head.querySelectorAll('style'), (node) => node.textContent)
      expect(styles).toContain('body { background-color: #f0f0f0; }')
    })
  })

  it('should write srcdoc into the iframe document', async () => {
    render(SrcDocExample)

    await waitFor(() =>
      expect(frameOf().contentDocument!.head.querySelector('base')).toHaveAttribute('target', '_blank'),
    )
  })

  it('should render the content into the srcdoc document', async () => {
    render(SrcDocExample)

    await waitFor(() =>
      expect(frameOf().contentDocument!.body.querySelector('h1')).toHaveTextContent('Hello from inside the frame!'),
    )
  })

  it('should emit mount and unmount', async () => {
    const { emitted, unmount } = render(ComponentUnderTest)

    await waitFor(() => expect(emitted('mount')).toHaveLength(1))
    expect(emitted('unmount')).toBeUndefined()

    unmount()
    expect(emitted('unmount')).toHaveLength(1)
  })
})
