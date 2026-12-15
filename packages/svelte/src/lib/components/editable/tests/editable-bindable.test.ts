import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { EditableModel } from '@zag-js/testing/vitest'
import { describe, expect, it } from 'vitest'
import Basic from '../examples/basic.svelte'
import ComponentUnderTest from './editable-bindable.test.svelte'

describe('Editable / bindable', () => {
  it('should write back bind:editingValue', async () => {
    render(ComponentUnderTest)
    await user.click(screen.getByText('Edit'))
    await waitFor(() => expect(screen.getByTestId('editing')).toHaveTextContent(/^$/))
    expect(screen.getByTestId('editing')).not.toHaveTextContent('null')
  })

  it('should leave edit mode when the bound editingValue is set to null', async () => {
    const { container } = render(ComponentUnderTest)
    const editable = new EditableModel({ element: container })
    await user.click(screen.getByText('Edit'))
    await editable.seeInput()

    await user.click(screen.getByRole('button', { name: 'stop' }))
    await waitFor(() => expect(screen.getByTestId('editing')).toHaveTextContent('null'))
    await editable.dontSeeInput()
  })
})

describe('Editable', () => {
  it('should commit with Enter and discard with Escape', async () => {
    const { container } = render(Basic)
    const editable = new EditableModel({ element: container, interactionType: 'keyboard' })

    await editable.clickPreview()
    await editable.seeInputValue('Hello World')
    await user.type(screen.getByRole('textbox'), '!{Enter}')
    await editable.dontSeeInput()
    await editable.seePreviewText('Hello World!')

    await editable.clickPreview()
    await user.type(screen.getByRole('textbox'), ' Plus')
    await editable.pressKey('Escape')
    await editable.dontSeeInput()
    await editable.seePreviewText('Hello World!')
  })
})
