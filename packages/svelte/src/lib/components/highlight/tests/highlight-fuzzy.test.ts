import { render } from '@testing-library/svelte'
import { describe, expect, it } from 'vitest'
import HighlightFuzzy from '../highlight-fuzzy.svelte'

const marked = (container: Element) => Array.from(container.querySelectorAll('mark'), (mark) => mark.textContent)

describe('HighlightFuzzy', () => {
  it('should mark the letters a fuzzy query matched', () => {
    const { container } = render(HighlightFuzzy, { props: { text: 'components/button.tsx', query: 'btn' } })
    expect(marked(container)).toEqual(['b', 't', 'n'])
    expect(container).toHaveTextContent('components/button.tsx')
  })

  it('should ignore case and join adjacent letters', () => {
    const { container } = render(HighlightFuzzy, { props: { text: 'pages/Settings.tsx', query: 'pgset' } })
    expect(marked(container)).toEqual(['p', 'g', 'Set'])
  })

  it('should leave the text unmarked when the query does not match', () => {
    const { container } = render(HighlightFuzzy, { props: { text: 'components/button.tsx', query: 'xyz' } })
    expect(container.querySelector('mark')).toBeNull()
    expect(container).toHaveTextContent('components/button.tsx')
  })

  it('should forward attributes to every mark', () => {
    const { container } = render(HighlightFuzzy, {
      props: { text: 'components/button.tsx', query: 'btn', class: 'match' },
    })
    for (const mark of container.querySelectorAll('mark')) expect(mark).toHaveClass('match')
  })

  it('should update when the query changes', async () => {
    const { container, rerender } = render(HighlightFuzzy, { props: { text: 'hooks/use-debounce.ts', query: 'hk' } })
    expect(marked(container)).toEqual(['h', 'k'])
    await rerender({ text: 'hooks/use-debounce.ts', query: 'usedb' })
    expect(marked(container)).toEqual(['use', 'd', 'b'])
  })
})
