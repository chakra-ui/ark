import { act, render, screen, waitFor } from '@testing-library/react'
import user from '@testing-library/user-event'
import { SwitchModel } from '@zag-js/testing/vitest'
import { axe } from 'vitest-axe'
import { ComponentUnderTest, SwitchWithField } from './basic.tsx'

describe('Switch', () => {
  it('should have no a11y violations', async () => {
    const { container } = await act(async () => render(<ComponentUnderTest />))
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should toggle state when clicked', async () => {
    const onCheckedChange = vi.fn()
    const { container } = render(<ComponentUnderTest onCheckedChange={onCheckedChange} />)
    const switchModel = new SwitchModel({ element: container })

    await switchModel.clickLabel()

    await switchModel.seeIsChecked()
    await waitFor(() => expect(onCheckedChange).toHaveBeenCalledWith({ checked: true }))
  })

  it('should toggle with Space', async () => {
    const { container } = render(<ComponentUnderTest />)
    const switchModel = new SwitchModel({ element: container, interactionType: 'keyboard' })

    await switchModel.click()
    await switchModel.seeIsChecked()
    await switchModel.seeIsFocused()

    await switchModel.click()
    await switchModel.dontSeeIsChecked()
  })

  it('should not toggle when disabled', async () => {
    const onCheckedChange = vi.fn()

    const { container } = render(<ComponentUnderTest onCheckedChange={onCheckedChange} disabled />)
    const switchModel = new SwitchModel({ element: container })

    await switchModel.seeIsDisabled()

    await switchModel.click()

    await switchModel.dontSeeIsChecked()
    expect(onCheckedChange).not.toHaveBeenCalled()
  })

  it('should show invalid attribute when invalid', async () => {
    render(<ComponentUnderTest invalid />)

    const switchControl = screen.getByRole('switch')

    expect(switchControl).toHaveAttribute('aria-invalid', 'true')
  })

  it('should be required when required is true', async () => {
    render(<ComponentUnderTest required />)

    expect(screen.getByRole('switch')).toBeRequired()
  })
})

describe('Switch / Field', () => {
  it('should set checkbox as required', async () => {
    render(<SwitchWithField required />)
    expect(screen.getByRole('switch', { name: /label/i })).toBeRequired()
  })

  it('should set input as disabled', async () => {
    const { container } = render(<SwitchWithField disabled />)
    await new SwitchModel({ element: container }).seeIsDisabled()
  })

  it('should display helper text', async () => {
    render(<SwitchWithField />)
    expect(screen.getByText('Additional Info')).toBeInTheDocument()
  })

  it('should display error text when error is present', async () => {
    render(<SwitchWithField invalid />)
    expect(screen.getByText('Error Info')).toBeInTheDocument()
  })

  it('should focus on input when label is clicked', async () => {
    const { container } = render(<SwitchWithField />)
    const switchModel = new SwitchModel({ element: container })

    await user.click(screen.getByText(/label/i))
    await switchModel.seeIsFocused()
  })

  it('should not display error text when no error is present', async () => {
    render(<SwitchWithField />)
    expect(screen.getByText('Error Info')).not.toBeVisible()
  })
})
