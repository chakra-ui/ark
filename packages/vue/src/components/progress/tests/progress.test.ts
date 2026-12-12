import { render, screen } from '@testing-library/vue'
import { axe } from 'vitest-axe'
import ComponentUnderTest from './progress.test.vue'

describe('Progress', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(ComponentUnderTest)
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should handle value', async () => {
    render(ComponentUnderTest, {
      props: {
        value: 42,
      },
    })

    screen.getByText('42%')
  })

  it('should handle custom max range', async () => {
    render(ComponentUnderTest, {
      props: {
        value: 30,
        max: 30,
      },
    })

    screen.getByText('100%')
  })

  it('should follow value prop changes', async () => {
    const { rerender } = render(ComponentUnderTest, { props: { value: 42 } })
    screen.getByText('42%')

    await rerender({ value: 80 })

    await screen.findByText('80%')
  })
})
