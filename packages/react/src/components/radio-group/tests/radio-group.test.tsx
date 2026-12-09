import { act, render, screen } from '@testing-library/react'
import user from '@testing-library/user-event'
import { useState } from 'react'
import { axe } from 'vitest-axe'
import { ComponentUnderTest } from './basic.tsx'

describe('Radio Group', () => {
  it('should have no a11y violations', async () => {
    const { container } = await act(async () => render(<ComponentUnderTest />))
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should invoke onValueChange if another value has selected', async () => {
    const onValueChange = vi.fn()

    render(<ComponentUnderTest onValueChange={onValueChange} />)

    await user.click(screen.getByLabelText('Solid'))
    expect(onValueChange).toHaveBeenCalledWith({ value: 'solid' })
  })

  it.each([false, true])('keeps the native form value in sync when the parent accepts the change: %s', async (accept) => {
    const onValueChange = vi.fn()

    function ControlledRadioGroup() {
      const [value, setValue] = useState<string | null>('react')
      return (
        <form aria-label="Preferences">
          <ComponentUnderTest
            name="framework"
            value={value}
            onValueChange={(details) => {
              onValueChange(details)
              if (accept) setValue(details.value)
            }}
          />
        </form>
      )
    }

    render(<ControlledRadioGroup />)
    const form = screen.getByRole<HTMLFormElement>('form', { name: 'Preferences' })
    const react = screen.getByRole('radio', { name: 'React' })
    const solid = screen.getByRole('radio', { name: 'Solid' })
    expect(new FormData(form).get('framework')).toBe('react')

    await user.click(solid)

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith({ value: 'solid' })
    expect(accept ? solid : react).toBeChecked()
    expect(accept ? react : solid).not.toBeChecked()
    expect(new FormData(form).get('framework')).toBe(accept ? 'solid' : 'react')
  })

  it('should not invoke onValueChange if option is disabled', async () => {
    const onValueChange = vi.fn()

    render(<ComponentUnderTest onValueChange={onValueChange} />)

    await user.click(screen.getByLabelText('Svelte'))
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
