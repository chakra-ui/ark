import { render, screen } from '@testing-library/vue'
import user from '@testing-library/user-event'
import AsChildComponentUnderTest from './toast-root-as-child.test.vue'
import AsChildComponentComponentUnderTest from './toast-root-as-child-component.test.vue'
import DefaultComponentUnderTest from './toast-root-default.test.vue'
import RenderComponentUnderTest from './toast-root-render.test.vue'

describe('Toast.Root', () => {
  it('should render the ghosts inside the root by default', async () => {
    render(DefaultComponentUnderTest)

    await user.click(screen.getByRole('button', { name: 'Show toast' }))

    const root = await screen.findByRole('group')
    expect(document.querySelectorAll('[data-ghost]')).toHaveLength(2)
    expect(root.firstElementChild).toHaveAttribute('data-ghost', 'before')
    expect(root.lastElementChild).toHaveAttribute('data-ghost', 'after')
  })

  it('should apply the root props to the slotted element when using asChild', async () => {
    render(AsChildComponentUnderTest)

    await user.click(screen.getByRole('button', { name: 'Show toast' }))

    const root = await screen.findByTestId('toast-host')
    expect(root.tagName).toBe('ARTICLE')
    expect(root).toHaveAttribute('data-toast-root')
    expect(root).toHaveAttribute('role', 'group')
    expect(root).toHaveTextContent('Custom root')
    expect(document.querySelectorAll('[data-toast-root]')).toHaveLength(1)
    expect(document.querySelectorAll('[data-ghost]')).toHaveLength(2)
    expect(root.firstElementChild).toHaveAttribute('data-ghost', 'before')
    expect(root.lastElementChild).toHaveAttribute('data-ghost', 'after')
  })

  it('should render the element from the render slot, with the ghosts placed inside it', async () => {
    render(RenderComponentUnderTest)

    await user.click(screen.getByRole('button', { name: 'Show toast' }))

    const root = await screen.findByTestId('toast-host')
    expect(root.tagName).toBe('ARTICLE')
    expect(root).toHaveAttribute('data-toast-root')
    expect(root).toHaveTextContent('Custom root')
    expect(document.querySelectorAll('[data-toast-root]')).toHaveLength(1)
    expect(document.querySelectorAll('[data-ghost]')).toHaveLength(2)
    expect(root.firstElementChild).toHaveAttribute('data-ghost', 'before')
    expect(root.lastElementChild).toHaveAttribute('data-ghost', 'after')
  })

  it('should keep the ghosts inside a slotted component when using asChild', async () => {
    render(AsChildComponentComponentUnderTest)

    await user.click(screen.getByRole('button', { name: 'Show toast' }))

    const root = await screen.findByTestId('toast-host')
    expect(root.tagName).toBe('SECTION')
    expect(root).toHaveAttribute('data-toast-root')
    expect(root).toHaveTextContent('Custom root')
    expect(document.querySelectorAll('[data-ghost]')).toHaveLength(2)
    expect(root.firstElementChild).toHaveAttribute('data-ghost', 'before')
    expect(root.lastElementChild).toHaveAttribute('data-ghost', 'after')
  })
})
