import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import ComponentUnderTest from './render-state.test.svelte'

describe('CascadeSelect / render state', () => {
  it('should forward the part state to the render snippet', async () => {
    render(ComponentUnderTest)

    const trigger = screen.getByTestId('trigger')
    expect(trigger).toHaveTextContent('Closed')

    await user.click(trigger)
    await waitFor(() => expect(trigger).toHaveTextContent('Open'))

    await user.click(screen.getByText('Apple'))
    await user.click(trigger)
    await waitFor(() => expect(screen.getByText('Apple (selected)')).toBeInTheDocument())
  })
})
