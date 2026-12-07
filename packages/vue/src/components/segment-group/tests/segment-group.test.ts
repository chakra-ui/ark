import user from '@testing-library/user-event'
import { render, screen } from '@testing-library/vue'
import { axe } from 'vitest-axe'
import ComponentUnderTest from './segment-group.test.vue'

describe('Segment Group', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(ComponentUnderTest)
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should invoke onValueChange if another value has selected', async () => {
    const onValueChange = vi.fn()

    render(ComponentUnderTest, {
      props: {
        onValueChange,
      },
    })

    await user.click(screen.getByLabelText('Solid'))
    expect(onValueChange).toHaveBeenCalledWith({ value: 'solid' })
  })

  it('should not invoke onValueChange if option is disabled', async () => {
    const onValueChange = vi.fn()

    render(ComponentUnderTest, {
      props: {
        onValueChange,
      },
    })

    await user.click(screen.getByLabelText('Svelte'))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('should set data-invalid on root and items without leaking a raw invalid attribute', () => {
    render(ComponentUnderTest, {
      props: {
        invalid: true,
      },
    })

    const root = screen.getByRole('radiogroup')
    expect(root).toHaveAttribute('data-invalid', '')
    expect(root).not.toHaveAttribute('invalid')

    const item = screen.getByText('React').closest('[data-part="item"]')
    expect(item).toHaveAttribute('data-invalid', '')
  })

  it('should forward required to hidden inputs without leaking a raw required attribute', () => {
    render(ComponentUnderTest, {
      props: {
        required: true,
      },
    })

    const root = screen.getByRole('radiogroup')
    expect(root).toHaveAttribute('data-required', '')
    expect(root).toHaveAttribute('aria-required', 'true')
    expect(root).not.toHaveAttribute('required')

    const radios = screen.getAllByRole('radio')
    expect(radios.length).toBeGreaterThan(0)
    for (const radio of radios) {
      expect(radio).toBeRequired()
    }
  })
})
