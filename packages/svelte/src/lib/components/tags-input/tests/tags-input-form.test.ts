import { render, waitFor } from '@testing-library/svelte'
import { TagsInputModel } from '@zag-js/testing/vitest'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './tags-input-form.test.svelte'

describe('TagsInput / Form', () => {
  it('should submit each tag as its own value under name', async () => {
    const { container } = render(ComponentUnderTest)
    const tagsInput = new TagsInputModel({ element: container })
    const form = container.querySelector('form') as HTMLFormElement
    await waitFor(() => expect(new FormData(form).getAll('frameworks')).toEqual(['react', 'solid', 'vue']))

    await tagsInput.clickItemRemoveTrigger('solid')
    await tagsInput.dontSeeItem('solid')
    await waitFor(() => expect(new FormData(form).getAll('frameworks')).toEqual(['react', 'vue']))
  })

  it('should add a tag with Enter and remove the last one with Backspace', async () => {
    const { container } = render(ComponentUnderTest)
    const tagsInput = new TagsInputModel({ element: container })
    const form = container.querySelector('form') as HTMLFormElement

    await tagsInput.addItem('angular')
    await tagsInput.seeItems(['react', 'solid', 'vue', 'angular'])
    await waitFor(() => expect(new FormData(form).getAll('frameworks')).toEqual(['react', 'solid', 'vue', 'angular']))

    await tagsInput.pressKey('Backspace')
    await tagsInput.seeItemIsHighlighted('angular')
    await tagsInput.pressKey('Backspace')
    await tagsInput.seeItems(['react', 'solid', 'vue'])
    await waitFor(() => expect(new FormData(form).getAll('frameworks')).toEqual(['react', 'solid', 'vue']))
  })
})
