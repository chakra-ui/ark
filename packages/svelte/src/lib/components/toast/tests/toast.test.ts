import { render, screen } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import AsChildComponentUnderTest from './toast-root-as-child.test.svelte'
import DefaultComponentUnderTest from './toast-root-default.test.svelte'
import RenderComponentUnderTest from './toast-root-render.test.svelte'

describe('Toast.Root', () => {
  it('should render the ghosts inside the root by default', async () => {
    render(DefaultComponentUnderTest)

    await user.click(screen.getByRole('button', { name: 'Show toast' }))

    const root = await screen.findByRole('group')
    expect(document.querySelectorAll('[data-ghost]')).toHaveLength(2)
    expect(root.firstElementChild).toHaveAttribute('data-ghost', 'before')
    expect(root.lastElementChild).toHaveAttribute('data-ghost', 'after')
  })

  it.each([
    ['render', RenderComponentUnderTest],
    ['asChild', AsChildComponentUnderTest],
  ])('should render the %s element as the root, with only the ghosts placed in it', async (_, Component) => {
    render(Component)

    await user.click(screen.getByRole('button', { name: 'Show toast' }))

    const root = await screen.findByTestId('toast-host')
    expect(root.tagName).toBe('ARTICLE')
    expect(root).toHaveAttribute('data-toast-root')
    expect(root).toHaveTextContent('Custom root')
    expect(document.querySelectorAll('[data-toast-root]')).toHaveLength(1)
    expect(document.querySelectorAll('[data-ghost]')).toHaveLength(2)
    expect(root.firstElementChild).toHaveAttribute('data-ghost', 'before')
    expect(root.lastElementChild).toHaveAttribute('data-ghost', 'after')
    expect(root.firstElementChild).toHaveStyle({ position: 'absolute' })
    expect(root.lastElementChild).toHaveStyle({ position: 'absolute', bottom: '100%' })
  })
})
