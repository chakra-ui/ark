import user from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/vue'
import { HoverCardModel } from '@zag-js/testing/vitest'
import ComponentUnderTest from './hover-card.test.vue'

describe('Hover Card', () => {
  it('should open on hover', async () => {
    const { container } = render(ComponentUnderTest)
    const hoverCard = new HoverCardModel({ element: container })

    await hoverCard.hoverTrigger()
    await hoverCard.seeContent()

    await user.unhover(screen.getByText('Hover me'))
    await hoverCard.dontSeeContent()
  })

  it('should open on focus', async () => {
    const { container } = render(ComponentUnderTest)
    const hoverCard = new HoverCardModel({ element: container })

    await user.tab()
    await hoverCard.seeContent()
    await hoverCard.seeTriggerIsFocused()
  })

  it('should invoke onOpenChange', async () => {
    const onOpenChange = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { onOpenChange } })
    const hoverCard = new HoverCardModel({ element: container })

    await hoverCard.hoverTrigger()

    await hoverCard.seeContent()
    expect(onOpenChange).toHaveBeenCalledTimes(1)
  })

  it('should lazy mount', async () => {
    const { container } = render(ComponentUnderTest, { props: { lazyMount: true } })
    const hoverCard = new HoverCardModel({ element: container })

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await hoverCard.hoverTrigger()
    await hoverCard.seeContent()
    expect(screen.getByTestId('positioner')).toBeInTheDocument()
  })

  it('should lazy mount and unmount on exit', async () => {
    const { container } = render(ComponentUnderTest, { props: { lazyMount: true, unmountOnExit: true } })
    const hoverCard = new HoverCardModel({ element: container })

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await hoverCard.hoverTrigger()
    await hoverCard.seeContent()
    expect(screen.getByTestId('positioner')).toBeInTheDocument()

    await user.unhover(screen.getByText('Hover me'))
    await waitFor(() => expect(screen.queryByTestId('positioner')).not.toBeInTheDocument())
  })
})
