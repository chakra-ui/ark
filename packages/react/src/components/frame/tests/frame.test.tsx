import { act, render, screen, waitFor } from '@testing-library/react'
import { axe } from 'vitest-axe'
import { Basic } from '../examples/basic.tsx'
import { SrcDoc } from '../examples/src-doc.tsx'
import { ComponentUnderTest } from './basic.tsx'

const frameDoc = () => screen.getByTitle('Custom Frame').closest('iframe')?.contentDocument

describe('Frame', () => {
  it('should have no a11y violations', async () => {
    const { container } = await act(async () => render(<Basic />))
    const results = await axe(container, { iframes: false })

    expect(results).toHaveNoViolations()
  })

  it('should render its content into the iframe document', async () => {
    const { container } = render(<Basic />)

    await waitFor(() =>
      expect(frameDoc()?.querySelector('.frame-root h1')?.textContent).toBe('Hello from inside the frame!'),
    )
    expect(container.querySelector('h1')).toBeNull()
  })

  it('should add the head content to the iframe head', async () => {
    render(<Basic />)

    await waitFor(() => {
      const styles = Array.from(frameDoc()?.head.querySelectorAll('style') ?? [], (node) => node.textContent)
      expect(styles).toContain('body { background-color: #f0f0f0; }')
    })
  })

  it('should render into the document from srcDoc', async () => {
    render(<SrcDoc />)

    await waitFor(() => expect(frameDoc()?.body.querySelector('h1')?.textContent).toBe('Hello from inside the frame!'))
    expect(frameDoc()?.head.querySelector('base')?.getAttribute('target')).toBe('_blank')
    expect(frameDoc()?.querySelector('.frame-root')).toBeNull()
  })

  it('should give the iframe a default title', () => {
    render(<ComponentUnderTest />)

    expect(document.querySelector('iframe')?.title).toMatch(/^frame:/)
  })

  it('should call onMount and onUnmount', async () => {
    const onMount = vi.fn()
    const onUnmount = vi.fn()
    const { unmount } = render(<ComponentUnderTest onMount={onMount} onUnmount={onUnmount} />)

    await waitFor(() => expect(onMount).toHaveBeenCalledTimes(1))
    expect(onUnmount).not.toHaveBeenCalled()

    unmount()

    expect(onUnmount).toHaveBeenCalledTimes(1)
    expect(onMount).toHaveBeenCalledTimes(1)
  })
})
