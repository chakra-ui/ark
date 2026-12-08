import { render, screen } from '@solidjs/testing-library'
import user from '@testing-library/user-event'
import { ComponentUnderTest, SignaturePadWithField } from './basic.tsx'

describe('Signature Pad / Field', () => {
  it('should describe the control with the helper and error text', async () => {
    render(() => <SignaturePadWithField invalid />)
    expect(screen.getByRole('application')).toHaveAccessibleDescription('Error Info Additional Info')
  })

  it('should set signature pad as required', async () => {
    render(() => <SignaturePadWithField required />)
    expect(screen.getByRole('textbox', { hidden: true })).toBeRequired()
  })

  it('should set signature pad as disabled', async () => {
    render(() => <SignaturePadWithField disabled />)
    expect(screen.getByRole('application')).toHaveAttribute('aria-disabled', 'true')
  })

  it('should set signature pad as readonly', async () => {
    render(() => <SignaturePadWithField readOnly />)
    expect(screen.getByRole('textbox', { hidden: true })).toHaveAttribute('readonly')
  })

  it('should mark the control as invalid', async () => {
    render(() => <SignaturePadWithField invalid />)
    expect(await screen.findByRole('application')).toHaveAttribute('aria-invalid', 'true')
  })

  it('should display helper text', async () => {
    render(() => <SignaturePadWithField />)
    expect(screen.getByText('Additional Info')).toBeInTheDocument()
  })

  it('should display error text when error is present', async () => {
    render(() => <SignaturePadWithField invalid />)
    expect(screen.getByText('Error Info')).toBeInTheDocument()
  })

  it('should focus on signature pad when label is clicked', async () => {
    render(() => <SignaturePadWithField />)
    await user.click(screen.getByText(/label/i))
    expect(screen.getByRole('application')).toHaveFocus()
  })

  it('should not display error text when no error is present', async () => {
    render(() => <SignaturePadWithField />)
    expect(screen.queryByText('Error Info')).not.toBeInTheDocument()
  })
})

describe('Signature Pad / Invalid', () => {
  it('should mark the control as invalid', async () => {
    render(() => <ComponentUnderTest invalid />)
    expect(await screen.findByRole('application')).toHaveAttribute('aria-invalid', 'true')
  })
})
