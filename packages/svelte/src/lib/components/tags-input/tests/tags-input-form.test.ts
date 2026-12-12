import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './tags-input-form.test.svelte'

describe('TagsInput / Form', () => {
  it('should submit each tag as its own value under name', async () => {
    const { container } = render(ComponentUnderTest)
    const form = container.querySelector('form') as HTMLFormElement
    await waitFor(() => expect(new FormData(form).getAll('frameworks')).toEqual(['react', 'solid', 'vue']))

    await user.click(screen.getByRole('button', { name: 'Remove tag solid' }))
    await waitFor(() => expect(new FormData(form).getAll('frameworks')).toEqual(['react', 'vue']))
  })
})
