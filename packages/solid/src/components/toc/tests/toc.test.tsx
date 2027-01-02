import { Toc } from '@ark-ui/solid/toc'
import { render, screen } from '@solidjs/testing-library'
import { createSignal, flush } from 'solid-js'
import { describe, it, expect } from 'vitest'
import { ComponentUnderTest } from './basic.tsx'

describe('Toc', () => {
  it('should render correct semantic landmarks', () => {
    render(() => <ComponentUnderTest />)
    expect(screen.getByRole('navigation')).toBeInTheDocument()
    expect(screen.getByRole('article')).toBeInTheDocument()
    expect(screen.getByText(/on this page/i)).toBeInTheDocument()
  })

  it('should not render the root and nav with the same id', () => {
    const { container } = render(() => <ComponentUnderTest />)
    const nav = screen.getByRole('navigation')
    expect(nav).toHaveAttribute('id')
    expect(container.querySelector('[data-toc-root]')).not.toBe(nav)
    expect(container.querySelectorAll(`[id="${nav.id}"]`)).toHaveLength(1)
    expect(nav).toHaveAttribute('aria-labelledby', screen.getByText('On this page').id)
    expect(nav).toHaveAttribute('data-toc-nav')
    expect(container.querySelector('[data-toc-root]')).not.toHaveAttribute('aria-labelledby')
  })

  it('should render the correct number of items', () => {
    render(() => <ComponentUnderTest />)
    const items = screen.getAllByRole('listitem')
    expect(items.length).toBe(5)
  })

  it('should have correct hrefs for links', () => {
    render(() => <ComponentUnderTest />)
    const links = screen.getAllByRole('link')
    expect(links[0]).toHaveAttribute('href', '#introduction')
    expect(links[1]).toHaveAttribute('href', '#getting-started')
    expect(links[2]).toHaveAttribute('href', '#installation')
    expect(links[3]).toHaveAttribute('href', '#usage')
    expect(links[4]).toHaveAttribute('href', '#conclusion')
  })

  it('should have correct text content for links', () => {
    render(() => <ComponentUnderTest />)
    const links = screen.getAllByRole('link')
    expect(links[0]).toHaveTextContent('Introduction')
    expect(links[1]).toHaveTextContent('Getting Started')
    expect(links[2]).toHaveTextContent('Installation')
    expect(links[3]).toHaveTextContent('Usage')
    expect(links[4]).toHaveTextContent('Conclusion')
  })

  it('should have correct heading structure', () => {
    render(() => <ComponentUnderTest />)
    const headings = screen.getAllByRole('heading')
    expect(headings[0]).toHaveTextContent('Introduction')
    expect(headings[1]).toHaveTextContent('Getting Started')
    expect(headings[2]).toHaveTextContent('Installation')
    expect(headings[3]).toHaveTextContent('Usage')
    expect(headings[4]).toHaveTextContent('Conclusion')
  })

  it('should update the nav attributes', () => {
    const [expanded, setExpanded] = createSignal(false)
    render(() => (
      <Toc.Root items={[]}>
        <Toc.Nav data-expanded={expanded() ? '' : undefined} />
      </Toc.Root>
    ))
    expect(screen.getByRole('navigation')).not.toHaveAttribute('data-expanded')
    setExpanded(true)
    flush()
    expect(screen.getByRole('navigation')).toHaveAttribute('data-expanded')
  })
})
