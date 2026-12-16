import user from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/vue'
import { SwitchModel } from '@zag-js/testing/vitest'
import SwitchWithField from './switch-with-field.test.vue'
import ComponentUnderTest from './switch.test.vue'

describe('Switch', () => {
  it('should toggle state when clicked', async () => {
    const onCheckedChange = vi.fn()

    const { container } = render(ComponentUnderTest, { props: { onCheckedChange } })
    const switchModel = new SwitchModel({ element: container })

    await switchModel.click()

    await switchModel.seeIsChecked()
    await waitFor(() => expect(onCheckedChange).toHaveBeenCalledWith({ checked: true }))
  })

  it('should toggle with Space', async () => {
    const { container } = render(ComponentUnderTest)
    const switchModel = new SwitchModel({ element: container, interactionType: 'keyboard' })

    await switchModel.click()
    await switchModel.seeIsChecked()
    await switchModel.seeIsFocused()

    await switchModel.click()
    await switchModel.dontSeeIsChecked()
  })

  it('should not toggle when disabled', async () => {
    const onCheckedChange = vi.fn()

    const { container } = render(ComponentUnderTest, { props: { onCheckedChange, disabled: true } })
    const switchModel = new SwitchModel({ element: container })

    await switchModel.seeIsDisabled()

    await switchModel.click()

    await switchModel.dontSeeIsChecked()
    expect(onCheckedChange).not.toHaveBeenCalled()
  })

  it('should show invalid attribute when invalid', async () => {
    render(ComponentUnderTest, { props: { invalid: true } })
    const switchControl = screen.getByRole('switch')

    expect(switchControl).toHaveAttribute('aria-invalid', 'true')
  })

  it('should be required when required is true', async () => {
    render(ComponentUnderTest, { props: { required: true } })
    const switchControl = screen.getByRole('switch')

    expect(switchControl).toBeRequired()
  })
})

describe('Switch / Field', () => {
  it('should set switch as required', async () => {
    render(SwitchWithField, { props: { required: true } })
    expect(screen.getByRole('switch', { name: /label/i })).toBeRequired()
  })

  it('should set switch as disabled', async () => {
    const { container } = render(SwitchWithField, { props: { disabled: true } })
    await new SwitchModel({ element: container }).seeIsDisabled()
  })

  it('should display helper text', async () => {
    render(SwitchWithField)
    expect(screen.getByText('Additional Info')).toBeInTheDocument()
  })

  it('should display error text when error is present', async () => {
    render(SwitchWithField, { props: { invalid: true } })
    expect(screen.getByText('Error Info')).toBeInTheDocument()
  })

  it('should focus on switch when label is clicked', async () => {
    const { container } = render(SwitchWithField)
    const switchModel = new SwitchModel({ element: container })

    await user.click(screen.getByText(/label/i))
    await switchModel.seeIsFocused()
  })

  it('should not display error text when no error is present', async () => {
    render(SwitchWithField)
    expect(screen.getByText('Error Info')).not.toBeVisible()
  })
})
