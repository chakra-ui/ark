import { render, screen } from '@testing-library/react'
import user from '@testing-library/user-event'
import { NumberInputModel } from '@zag-js/testing/vitest'
import { axe } from 'vitest-axe'
import { ComponentUnderTest, NumberInputWithField } from './basic.tsx'

describe('NumberInput', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(<ComponentUnderTest />)
    await screen.findByRole('textbox')
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should handle wheel event when allowMouseWheel is true', async () => {
    const { container } = render(<ComponentUnderTest allowMouseWheel defaultValue={0} />)
    const numberInput = new NumberInputModel({ element: container })

    await numberInput.focusInput()
    await numberInput.seeInputIsFocused()

    await numberInput.wheelInput({ deltaY: -1 })
    await numberInput.seeInputValue('1')
  })

  it('should clamp an out-of-range value on blur by default', async () => {
    const { container } = render(<ComponentUnderTest min={0} max={10} defaultValue={15} />)
    const numberInput = new NumberInputModel({ element: container })

    await numberInput.focusInput()
    await numberInput.blurInput()

    await numberInput.seeInputValue('10')
    await numberInput.dontSeeInputIsInvalid()
  })

  it('should allow value to exceed max when allowOutOfRange is true', async () => {
    const { container } = render(<ComponentUnderTest allowOutOfRange max={10} defaultValue={15} />)
    const numberInput = new NumberInputModel({ element: container })

    await numberInput.seeInputValue('15')
    await numberInput.seeInputIsInvalid()
  })

  it('should handle custom format and parse functions', async () => {
    const { container } = render(
      <ComponentUnderTest
        formatOptions={{
          currency: 'USD',
        }}
        defaultValue={5}
      />,
    )

    await new NumberInputModel({ element: container }).seeInputValue('5')
  })

  it('should increment value by step when using increment button', async () => {
    const { container } = render(<ComponentUnderTest step={5} defaultValue={0} />)
    const numberInput = new NumberInputModel({ element: container })

    await user.click(screen.getByText('+1'))
    await numberInput.seeInputValue('5')
  })

  it('should decrement value by step when using decrement button', async () => {
    const { container } = render(<ComponentUnderTest step={5} defaultValue={10} />)
    const numberInput = new NumberInputModel({ element: container })

    await user.click(screen.getByText('-1'))
    await numberInput.seeInputValue('5')
  })

  it('should disable the decrement button at min', async () => {
    const { container } = render(<ComponentUnderTest min={0} defaultValue={0} />)
    const numberInput = new NumberInputModel({ element: container })

    await numberInput.seeDecrementTriggerIsDisabled()
    await numberInput.dontSeeIncrementTriggerIsDisabled()
  })

  it('should step with ArrowUp and ArrowDown', async () => {
    const { container } = render(<ComponentUnderTest defaultValue={5} />)
    const numberInput = new NumberInputModel({ element: container })

    await numberInput.focusInput()
    await numberInput.pressKey('ArrowUp')
    await numberInput.seeInputValue('6')
    await numberInput.pressKey('ArrowDown', 2)
    await numberInput.seeInputValue('4')
  })

  it('should handle min and max fraction digits', async () => {
    const { container } = render(
      <ComponentUnderTest defaultValue={1} formatOptions={{ minimumFractionDigits: 2, maximumFractionDigits: 3 }} />,
    )
    const numberInput = new NumberInputModel({ element: container })
    await numberInput.seeInputValue('1.00')

    await numberInput.fillInput('')
    await numberInput.seeInputValue('')

    await numberInput.typeInInput('1.1234')
    await numberInput.blurInput()

    await numberInput.seeInputValue('1.123')
  })
})

describe('NumberInput / Field', () => {
  it('should set input as required', async () => {
    render(<NumberInputWithField required />)
    expect(await screen.findByRole('textbox', { name: /label/i })).toBeRequired()
  })

  it('should set input as disabled', async () => {
    const { container } = render(<NumberInputWithField disabled />)
    const numberInput = new NumberInputModel({ element: container })
    await numberInput.seeInputIsDisabled()
    await numberInput.seeIncrementTriggerIsDisabled()
  })

  it('should set input as readonly', async () => {
    const { container } = render(<NumberInputWithField readOnly />)
    await new NumberInputModel({ element: container }).seeInputIsReadOnly()
  })

  it('should display helper text', async () => {
    render(<NumberInputWithField />)
    expect(await screen.findByText('Additional Info')).toBeInTheDocument()
  })

  it('should display error text when error is present', async () => {
    render(<NumberInputWithField invalid />)
    expect(await screen.findByText('Error Info')).toBeInTheDocument()
  })

  it('should focus on input when label is clicked', async () => {
    const { container } = render(<NumberInputWithField />)
    await user.click(screen.getByText(/label/i))
    await new NumberInputModel({ element: container }).seeInputIsFocused()
  })

  it('should not display error text when no error is present', async () => {
    render(<NumberInputWithField />)
    await screen.findByRole('textbox', { name: /label/i })
    expect(screen.getByText('Error Info')).not.toBeVisible()
  })

  describe('prop: largeStep', () => {
    it('should increment by the default largeStep (10 * step) when Shift is held', async () => {
      const { container } = render(<ComponentUnderTest defaultValue={5} />)
      const numberInput = new NumberInputModel({ element: container })
      await numberInput.focusInput()
      await user.keyboard('{Shift>}[ArrowUp]{/Shift}')
      await numberInput.seeInputValue('15')
    })

    it('should use an explicit largeStep when Shift is held', async () => {
      const { container } = render(<ComponentUnderTest defaultValue={5} largeStep={5} />)
      const numberInput = new NumberInputModel({ element: container })
      await numberInput.focusInput()
      await user.keyboard('{Shift>}[ArrowUp]{/Shift}')
      await numberInput.seeInputValue('10')
    })

    it('should not use largeStep when Shift is not held', async () => {
      const { container } = render(<ComponentUnderTest defaultValue={5} largeStep={5} />)
      const numberInput = new NumberInputModel({ element: container })
      await numberInput.focusInput()
      await numberInput.pressKey('ArrowUp')
      await numberInput.seeInputValue('6')
    })
  })

  describe('prop: smallStep', () => {
    it('should increment by the default smallStep (step / 10) when Alt is held', async () => {
      const { container } = render(<ComponentUnderTest defaultValue={5} />)
      const numberInput = new NumberInputModel({ element: container })
      await numberInput.focusInput()
      await user.keyboard('{Alt>}[ArrowUp]{/Alt}')
      await numberInput.seeInputValue('5.1')
    })

    it('should use an explicit smallStep when Alt is held', async () => {
      const { container } = render(<ComponentUnderTest defaultValue={5} smallStep={0.5} />)
      const numberInput = new NumberInputModel({ element: container })
      await numberInput.focusInput()
      await user.keyboard('{Alt>}[ArrowUp]{/Alt}')
      await numberInput.seeInputValue('5.5')
    })
  })
})
