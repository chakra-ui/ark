import { render, screen, waitFor } from '@testing-library/vue'
import user from '@testing-library/user-event'
import ComponentUnderTest from './render-state.test.vue'

describe('CascadeSelect / render state', () => {
  it('should forward the part state to the render slot', async () => {
    render(ComponentUnderTest)

    const trigger = screen.getByRole('combobox')
    expect(trigger).toHaveTextContent('Closed')

    await user.click(trigger)
    await waitFor(() => expect(trigger).toHaveTextContent('Open'))

    await user.click(screen.getByText('Apple'))
    await user.click(trigger)
    await waitFor(() => expect(screen.getByText('Apple (selected)')).toBeInTheDocument())
  })
})
