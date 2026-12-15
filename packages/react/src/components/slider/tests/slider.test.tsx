import { LocaleProvider } from '@ark-ui/react/locale'
import { act, render, waitFor } from '@testing-library/react'
import user from '@testing-library/user-event'
import { SliderModel } from '@zag-js/testing/vitest'
import { axe } from 'vitest-axe'
import { ComponentUnderTest } from './basic.tsx'

describe('Slider', () => {
  it('should have no a11y violations', async () => {
    const { container } = await act(async () => render(<ComponentUnderTest />))
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should be possible to control it with the arrow keys', async () => {
    const { container } = render(<ComponentUnderTest />)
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
    const { container } = render(<ComponentUnderTest />)
    const slider = new SliderModel({ element: container })

    await slider.focusThumb(0)
    await slider.pressKey('Home')
    await slider.seeThumbValue(0, -50)

    await slider.focusThumb(1)
    await slider.pressKey('End')
    await slider.seeThumbValue(1, 50)
    await slider.seeThumbIsFocused(1)
  })

  it('should not be possible to overlap the right thumb with the left thumb', async () => {
    const { container } = render(<ComponentUnderTest />)
    const slider = new SliderModel({ element: container })
    await slider.focusThumb(0)
    await slider.pressKey('End')
    await slider.seeThumbValue(0, 20)

    await slider.pressKey('ArrowRight')
    await slider.seeThumbValue(0, 20)
  })

  it('should be possible to control it with the arrow keys in rtl mode', async () => {
    const { container } = render(
      <LocaleProvider locale="ar-AE">
        <ComponentUnderTest />
      </LocaleProvider>,
    )
    const slider = new SliderModel({ element: container })

    await slider.focusThumb(0)
    await slider.pressKey('ArrowRight')
    await slider.seeThumbValue(0, -21)

    await slider.pressKey('ArrowLeft')
    await slider.seeThumbValue(0, -20)

    await slider.focusThumb(1)
    await slider.pressKey('ArrowRight')
    await slider.seeThumbValue(1, 19)

    await slider.pressKey('ArrowLeft')
    await slider.seeThumbValue(1, 20)
  })

  it('should be possible to control it with the arrow keys in vertical mode', async () => {
    const { container } = render(<ComponentUnderTest orientation="vertical" />)
    const slider = new SliderModel({ element: container })

    await slider.focusThumb(0)
    await slider.pressKey('ArrowUp')
    await slider.seeThumbValue(0, -19)

    await slider.pressKey('ArrowDown')
    await slider.seeThumbValue(0, -20)

    await slider.focusThumb(1)
    await slider.pressKey('ArrowUp')
    await slider.seeThumbValue(1, 21)

    await slider.pressKey('ArrowDown')
    await slider.seeThumbValue(1, 20)
  })

  it('should handle disabled state', async () => {
    const { container } = render(<ComponentUnderTest disabled />)
    const slider = new SliderModel({ element: container })

    await slider.seeThumbIsDisabled(0)
    await slider.seeThumbIsDisabled(1)
  })

  it('should emit correct onValueChange events', async () => {
    const onValueChange = vi.fn()
    const { container } = render(<ComponentUnderTest onValueChange={onValueChange} />)
    const slider = new SliderModel({ element: container })

    await slider.focusThumb(0)
    await slider.pressKey('ArrowRight')

    await waitFor(() => expect(onValueChange).toHaveBeenCalledTimes(1))
  })

  describe('prop: largeStep', () => {
    it('should step by the default largeStep (10 * step) when Shift is held', async () => {
      const { container } = render(<ComponentUnderTest />)
      const slider = new SliderModel({ element: container })

      await slider.focusThumb(0)
      await user.keyboard('{Shift>}[ArrowRight]{/Shift}')
      await slider.seeThumbValue(0, -10)
    })

    it('should step by the default largeStep when PageUp/PageDown is pressed', async () => {
      const { container } = render(<ComponentUnderTest />)
      const slider = new SliderModel({ element: container })

      await slider.focusThumb(0)
      await slider.pressKey('PageUp')
      await slider.seeThumbValue(0, -10)

      await slider.pressKey('PageDown')
      await slider.seeThumbValue(0, -20)
    })

    it('should use an explicit largeStep when Shift is held', async () => {
      const { container } = render(<ComponentUnderTest largeStep={5} />)
      const slider = new SliderModel({ element: container })

      await slider.focusThumb(0)
      await user.keyboard('{Shift>}[ArrowRight]{/Shift}')
      await slider.seeThumbValue(0, -15)
    })
  })
})
