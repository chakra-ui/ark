import { render, screen } from '@testing-library/svelte'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './editable-as-child.test.svelte'

describe('Editable / asChild', () => {
  it('should render custom element when using asChild snippet', () => {
    render(ComponentUnderTest)
    const root = screen.getByTestId('editable-root')
    expect(root.tagName).toBe('SECTION')
    expect(root).toHaveAttribute('data-scope', 'editable')
    expect(root).toHaveAttribute('data-part', 'root')
    expect(screen.getByText('Hello')).toBeInTheDocument()
  })
})
