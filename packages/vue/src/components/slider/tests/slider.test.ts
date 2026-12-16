import user from '@testing-library/user-event'
import { render } from '@testing-library/vue'
import { SliderModel } from '@zag-js/testing/vitest'
import ComponentUnderTest from './slider.test.vue'

describe('Slider', () => {
  it('should be possible to control it with the arrow keys', async () => {
    const { container } = render(ComponentUnderTest)
    const slider = new SliderModel({ element: container })
    await slider.focusThumb(0)
    await slider.pressKey('ArrowRight')
    await slider.seeThumbValue(0, -19)
    await slider.pressKey('ArrowLeft')
    await slider.seeThumbValue(0, -20)
    await slider.focusThumb(1)
    await slider.pressKey('ArrowRight')
    await slider.seeThumbValue(1, 21)
    await slider.pressKey('ArrowLeft')
    await slider.seeThumbValue(1, 20)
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

  describe('prop: largeStep', () => {
    it('should step by the default largeStep (10 * step) when Shift is held', async () => {
      const { container } = render(ComponentUnderTest)
      const slider = new SliderModel({ element: container })
      await slider.focusThumb(0)
      await user.keyboard('{Shift>}[ArrowRight]{/Shift}')
      await slider.seeThumbValue(0, -10)
    })

    it('should step by the default largeStep when PageUp/PageDown is pressed', async () => {
      const { container } = render(ComponentUnderTest)
      const slider = new SliderModel({ element: container })
      await slider.focusThumb(0)
      await slider.pressKey('PageUp')
      await slider.seeThumbValue(0, -10)
      await slider.pressKey('PageDown')
      await slider.seeThumbValue(0, -20)
    })

    it('should use an explicit largeStep when Shift is held', async () => {
      const { container } = render(ComponentUnderTest, { props: { largeStep: 5 } })
      const slider = new SliderModel({ element: container })
      await slider.focusThumb(0)
      await user.keyboard('{Shift>}[ArrowRight]{/Shift}')
      await slider.seeThumbValue(0, -15)
    })
  })

  // it('should not be possible to overlap the right thumb with the left thumb', async () => {
  //   render(ComponentUnderTest)
  //   const [leftThumb] = screen.getAllByRole('slider', { hidden: true })
  //   leftThumb.focus()
  //   await user.keyboard('[End]')
  //   expect(leftThumb).toHaveAttribute('aria-valuenow', '20')
  //   await user.keyboard('[ArrowRight]')
  //   expect(leftThumb).toHaveAttribute('aria-valuenow', '20')
  // })

  // it('should be possible to control it with the arrow keys in rtl mode', async () => {
  //   render(ComponentUnderTest, { props: { dir: 'rtl' } })
  //   const [leftThumb, rightThumb] = screen.getAllByRole('slider', { hidden: true })
  //   leftThumb.focus()
  //   await user.keyboard('[ArrowRight]')
  //   expect(leftThumb).toHaveAttribute('aria-valuenow', '-21')
  //   await user.keyboard('[ArrowLeft]')
  //   expect(leftThumb).toHaveAttribute('aria-valuenow', '-20')
  //   rightThumb.focus()
  //   await user.keyboard('[ArrowRight]')
  //   expect(rightThumb).toHaveAttribute('aria-valuenow', '19')
  //   await user.keyboard('[ArrowLeft]')
  //   expect(rightThumb).toHaveAttribute('aria-valuenow', '20')
  // })

  // it.skip('should be possible to control it with the arrow keys in vertical mode', async () => {
  //   render(ComponentUnderTest, { props: { orientation: 'vertical' } })
  //   const [leftThumb, rightThumb] = screen.getAllByRole('slider', { hidden: true })

  //   leftThumb.focus()
  //   await waitFor(() => expect(leftThumb).toHaveFocus())

  //   await user.keyboard('[ArrowUp]', { delay: 10 })
  //   await waitFor(() => expect(leftThumb).toHaveAttribute('aria-valuenow', '-19'))

  //   await user.keyboard('[ArrowDown]')
  //   await waitFor(() => expect(leftThumb).toHaveAttribute('aria-valuenow', '-20'))

  //   rightThumb.focus()
  //   await waitFor(() => expect(rightThumb).toHaveFocus())

  //   await user.keyboard('[ArrowUp]')
  //   await waitFor(() => expect(rightThumb).toHaveAttribute('aria-valuenow', '21'))

  //   await user.keyboard('[ArrowDown]')
  //   await waitFor(() => expect(rightThumb).toHaveAttribute('aria-valuenow', '20'))
  // })

  // it('should handle disabled state', async () => {
  //   render(ComponentUnderTest, { props: { disabled: true } })
  //   const [leftThumb, rightThumb] = screen.getAllByRole('slider', { hidden: true })
  //   expect(leftThumb).toHaveAttribute('aria-disabled', 'true')
  //   expect(rightThumb).toHaveAttribute('aria-disabled', 'true')
  // })

  // it('should emit correct onValueChange events', async () => {
  //   const onValueChange = vi.fn()
  //   render(ComponentUnderTest, { props: { onValueChange } })
  //   const [leftThumb] = screen.getAllByRole('slider', { hidden: true })
  //   leftThumb.focus()
  //   await user.keyboard('[ArrowRight]')
  //   await waitFor(() => expect(onValueChange).toHaveBeenCalledTimes(1))
  // })
})
