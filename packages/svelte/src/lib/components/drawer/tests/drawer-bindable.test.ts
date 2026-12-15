import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { DrawerModel } from '@zag-js/testing/vitest'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './drawer-bindable.test.svelte'

describe('Drawer / bindable', () => {
  it('should write back bind:triggerValue', async () => {
    render(ComponentUnderTest)
    const drawer = new DrawerModel({ element: screen.getByText('Second') })

    await drawer.clickTrigger()
    await drawer.seeContent()
    await waitFor(() => expect(screen.getByTestId('trigger')).toHaveTextContent('second'))
  })

  it('should write back bind:snapPoint', async () => {
    render(ComponentUnderTest)
    await user.click(screen.getByRole('button', { name: 'snap' }))
    await waitFor(() => expect(screen.getByTestId('snap-point')).toHaveTextContent('1'))
  })
})
