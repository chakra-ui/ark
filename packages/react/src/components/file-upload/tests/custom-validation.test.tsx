import { render, screen, waitFor } from '@testing-library/react'
import user from '@testing-library/user-event'
import { CustomValidation } from '../examples/custom-validation.tsx'

const file = (name: string) => new File(['hello'], name, { type: 'text/plain' })

describe('FileUpload / CustomValidation', () => {
  it('should reject names the drive cannot store and explain how to fix them', async () => {
    const { container } = render(<CustomValidation />)
    const input = container.querySelector<HTMLInputElement>('input[type="file"]')!

    await user.upload(input, [file('budget.xlsx'), file('q3#final.pdf'), file(`${'a'.repeat(70)}.txt`)])

    await waitFor(() => expect(container.querySelectorAll('[data-rejected]')).toHaveLength(2))
    expect(screen.getByText('budget.xlsx').closest('[data-rejected]')).toBeNull()
    expect(screen.getByText('Rename it: names can’t contain # % : * ? " < > |')).toBeInTheDocument()
    expect(screen.getByText('Rename it: names can be up to 60 characters')).toBeInTheDocument()
  })
})
