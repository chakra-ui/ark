import user from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/vue'
import { h } from 'vue'
import { axe } from 'vitest-axe'
import ComponentUnderTest from './segment-group.test.vue'

describe('Segment Group', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(ComponentUnderTest)
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should label the group and render items as radio buttons', () => {
    render(ComponentUnderTest)

    expect(screen.getByRole('radiogroup')).toHaveAccessibleName('Framework')
    expect(screen.getByRole('radiogroup')).toHaveAttribute('aria-orientation', 'horizontal')
    expect(screen.getByRole('radio', { name: 'Solid' }).tagName).toBe('BUTTON')
  })

  it('should invoke onValueChange if another value has selected', async () => {
    const onValueChange = vi.fn()

    render(ComponentUnderTest, {
      props: {
        onValueChange,
      },
    })

    await user.click(screen.getByRole('radio', { name: 'Solid' }))
    expect(onValueChange).toHaveBeenCalledWith({ value: 'solid' })
    await waitFor(() => expect(screen.getByRole('radio', { name: 'Solid' })).toHaveAttribute('aria-checked', 'true'))
  })

  it('should not invoke onValueChange if option is disabled', async () => {
    const onValueChange = vi.fn()

    render(ComponentUnderTest, {
      props: {
        onValueChange,
      },
    })

    await user.click(screen.getByRole('radio', { name: 'Svelte' }))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('should move the selection with arrow keys, Home and End', async () => {
    render(ComponentUnderTest, { props: { defaultValue: 'react' } })

    await user.click(screen.getByRole('radio', { name: 'React' }))
    await user.keyboard('{ArrowRight}')
    await waitFor(() => expect(screen.getByRole('radio', { name: 'Solid' })).toHaveAttribute('aria-checked', 'true'))

    await user.keyboard('{End}')
    await waitFor(() => expect(screen.getByRole('radio', { name: 'Vue' })).toHaveAttribute('aria-checked', 'true'))

    await user.keyboard('{Home}')
    await waitFor(() => expect(screen.getByRole('radio', { name: 'React' })).toHaveAttribute('aria-checked', 'true'))
  })

  it('should wrap focus by default when loopFocus is not passed', async () => {
    render(ComponentUnderTest, { props: { defaultValue: 'vue' } })

    await user.click(screen.getByRole('radio', { name: 'Vue' }))
    await user.keyboard('{ArrowRight}')
    await waitFor(() => expect(screen.getByRole('radio', { name: 'React' })).toHaveAttribute('aria-checked', 'true'))
  })

  it('should submit the value through one hidden input', async () => {
    render({
      render: () =>
        h('form', { 'data-testid': 'form' }, [h(ComponentUnderTest, { name: 'framework', defaultValue: 'vue' })]),
    })
    const form = screen.getByTestId('form') as HTMLFormElement

    expect(form.querySelectorAll('input')).toHaveLength(1)
    expect(new FormData(form).get('framework')).toBe('vue')

    await user.click(screen.getByRole('radio', { name: 'Solid' }))
    await waitFor(() => expect(new FormData(form).get('framework')).toBe('solid'))
  })
})
