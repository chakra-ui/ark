import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { SliderModel } from '@zag-js/testing/vitest'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import BindableComponentUnderTest from './tests/slider-bindable.test.svelte'
import ComponentUnderTest from './tests/slider.test.svelte'

const getThumbs = () => screen.getAllByRole('slider', { hidden: true })

describe('Slider', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(ComponentUnderTest)

    expect(await axe(container)).toHaveNoViolations()
  })

  it('should render a thumb per value with its bounds', async () => {
    const { container } = render(ComponentUnderTest)
    const slider = new SliderModel({ element: container })
    const [left, right] = getThumbs()

    await slider.seeThumbValue(0, -20)
    await slider.seeThumbValue(1, 20)
    expect(left).toHaveAttribute('aria-valuemin', '-50')
    expect(right).toHaveAttribute('aria-valuemax', '50')
  })

  it('should move a thumb with the arrow keys and invoke onValueChange', async () => {
    const onValueChange = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { onValueChange } })
    const slider = new SliderModel({ element: container })

    await slider.focusThumb(0)
    await slider.pressKey('ArrowRight')
    await slider.seeThumbValue(0, -19)
    await waitFor(() => expect(onValueChange).toHaveBeenLastCalledWith(expect.objectContaining({ value: [-19, 20] })))

    await slider.focusThumb(1)
    await slider.pressKey('ArrowLeft')
    await slider.seeThumbValue(1, 19)
  })

  it('should jump to the ends of its range with Home and End', async () => {
    const { container } = render(ComponentUnderTest)
    const slider = new SliderModel({ element: container })

    await slider.focusThumb(0)
    await slider.pressKey('Home')
    await slider.seeThumbValue(0, -50)

    await slider.focusThumb(1)
    await slider.pressKey('End')
    await slider.seeThumbValue(1, 50)
    await slider.seeThumbIsFocused(1)
  })

  it('should not let the left thumb pass the right thumb', async () => {
    const { container } = render(ComponentUnderTest)
    const slider = new SliderModel({ element: container })

    await slider.focusThumb(0)
    await slider.pressKey('End')
    await slider.seeThumbValue(0, 20)

    await slider.pressKey('ArrowRight')
    await slider.seeThumbValue(0, 20)
  })

  it('should flip the arrow keys in a right-to-left locale', async () => {
    const { container } = render(ComponentUnderTest, { props: { locale: 'ar-AE' } })
    const slider = new SliderModel({ element: container })

    await slider.focusThumb(0)
    await slider.pressKey('ArrowRight')
    await slider.seeThumbValue(0, -21)
  })

  it('should use the arrow keys in vertical orientation', async () => {
    const { container } = render(ComponentUnderTest, { props: { orientation: 'vertical' } })
    const slider = new SliderModel({ element: container })

    await slider.focusThumb(0)
    await slider.pressKey('ArrowUp')
    await slider.seeThumbValue(0, -19)
  })

  it('should step by largeStep with Shift held', async () => {
    const { container } = render(ComponentUnderTest)
    const slider = new SliderModel({ element: container })

    await slider.focusThumb(0)
    await user.keyboard('{Shift>}[ArrowLeft]{/Shift}')
    await slider.seeThumbValue(0, -30)
  })

  it('should disable every thumb when disabled', async () => {
    const { container } = render(ComponentUnderTest, { props: { disabled: true } })
    const slider = new SliderModel({ element: container })

    await slider.seeThumbIsDisabled(0)
    await slider.seeThumbIsDisabled(1)
    await slider.seeIsDisabled()
  })

  it('should set the merged data attributes', () => {
    render(ComponentUnderTest)

    expect(screen.getByTestId('control')).toHaveAttribute('data-slider-control')
    expect(getThumbs()[0]).toHaveAttribute('data-slider-thumb')
    expect(screen.getByText('Quantity')).toHaveAttribute('data-slider-label')
  })

  it('should follow and write back bind:value', async () => {
    const { container } = render(BindableComponentUnderTest)
    const slider = new SliderModel({ element: container })

    await slider.seeThumbValue(0, 40)

    await user.click(screen.getByText('set 60'))
    await slider.seeThumbValue(0, 60)

    await slider.focusThumb(0)
    await slider.pressKey('ArrowRight')
    await waitFor(() => expect(screen.getByTestId('value')).toHaveTextContent('61'))
  })
})
