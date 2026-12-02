import { render, screen } from '@testing-library/svelte'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import BasicComponent from './tests/basic.svelte'

describe('Toc', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(BasicComponent)
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('should render Nav as a nav landmark', () => {
    render(BasicComponent)
    expect(screen.getByRole('navigation')).toBeInTheDocument()
  })

  it('should render Content as an article', () => {
    const { container } = render(BasicComponent)
    expect(container.querySelector('article')).toBeInTheDocument()
  })

  it('should not render the root and nav with the same id', () => {
    const { container } = render(BasicComponent)
    const root = container.querySelector('[data-toc-root]')
    const nav = screen.getByRole('navigation')
    expect(root).toBeInTheDocument()
    expect(nav).toHaveAttribute('id')
    expect(root?.id).not.toBe(nav.id)
    expect(nav).toHaveAttribute('aria-labelledby', screen.getByText('On this page').id)
    expect(nav).toHaveAttribute('data-toc-nav')
    expect(root).not.toHaveAttribute('aria-labelledby')
  })

  it('should render the title', () => {
    render(BasicComponent)
    expect(screen.getByText('On this page')).toBeInTheDocument()
  })

  it('should render all links with correct hrefs', () => {
    render(BasicComponent)
    expect(screen.getByRole('link', { name: 'introduction' })).toHaveAttribute('href', '#introduction')
    expect(screen.getByRole('link', { name: 'usage' })).toHaveAttribute('href', '#usage')
    expect(screen.getByRole('link', { name: 'api reference' })).toHaveAttribute('href', '#api-reference')
  })

  it('should render the indicator', () => {
    render(BasicComponent)
    expect(screen.getByTestId('indicator')).toHaveAttribute('data-toc-indicator')
  })

  it('should render the indicator as a hidden list item', () => {
    render(BasicComponent)
    const indicator = screen.getByTestId('indicator')
    expect(indicator.tagName).toBe('LI')
    expect(indicator.parentElement).toHaveAttribute('data-toc-list')
    expect(indicator).toHaveAttribute('aria-hidden', 'true')
  })

  it('should apply part attributes to all parts', () => {
    const { container } = render(BasicComponent)
    expect(container.querySelector('[data-toc-title]')).toBeInTheDocument()
    expect(container.querySelector('[data-toc-list]')).toBeInTheDocument()
    expect(container.querySelector('[data-toc-item]')).toBeInTheDocument()
    expect(container.querySelector('[data-toc-link]')).toBeInTheDocument()
    expect(container.querySelector('[data-toc-indicator]')).toBeInTheDocument()
  })

  it('should set data-active on the link matching defaultActiveIds', () => {
    const { container } = render(BasicComponent, { props: { defaultActiveIds: ['usage'] } })
    expect(container.querySelector('[data-toc-link][data-value="usage"]')).toHaveAttribute('data-active', '')
    expect(container.querySelector('[data-toc-link][data-value="introduction"]')).not.toHaveAttribute('data-active')
  })

  it('should support multiple defaultActiveIds', () => {
    const { container } = render(BasicComponent, { props: { defaultActiveIds: ['introduction', 'usage'] } })
    expect(container.querySelector('[data-toc-link][data-value="introduction"]')).toHaveAttribute('data-active', '')
    expect(container.querySelector('[data-toc-link][data-value="usage"]')).toHaveAttribute('data-active', '')
    expect(container.querySelector('[data-toc-link][data-value="installation"]')).not.toHaveAttribute('data-active')
  })

  it('should reflect controlled activeIds', () => {
    const { container } = render(BasicComponent, { props: { activeIds: ['installation'] } })
    expect(container.querySelector('[data-toc-link][data-value="installation"]')).toHaveAttribute('data-active', '')
    expect(container.querySelector('[data-toc-link][data-value="introduction"]')).not.toHaveAttribute('data-active')
  })

  it('should update active link when controlled activeIds change', async () => {
    const { container, rerender } = render(BasicComponent, { props: { activeIds: ['introduction'] } })
    expect(container.querySelector('[data-toc-link][data-value="introduction"]')).toHaveAttribute('data-active', '')

    await rerender({ activeIds: ['usage'] })
    expect(container.querySelector('[data-toc-link][data-value="usage"]')).toHaveAttribute('data-active', '')
    expect(container.querySelector('[data-toc-link][data-value="introduction"]')).not.toHaveAttribute('data-active')
  })
})
