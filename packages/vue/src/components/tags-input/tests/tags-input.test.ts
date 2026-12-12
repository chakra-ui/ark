import user from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/vue'
import WithField from '../examples/with-field.vue'
import ComponentUnderTest from './tags-input.test.vue'

describe('TagsInput', () => {
  it('should allow to add a new item', async () => {
    render(ComponentUnderTest)

    const input = screen.getByPlaceholderText('Add tag')
    await user.type(input, 'angular[enter]')

    expect(screen.queryByText('angular')).toHaveAttribute('data-tags-input-item-text')
  })

  it('should allow to add and delete a new item', async () => {
    render(ComponentUnderTest)

    const input = screen.getByPlaceholderText('Add tag')
    await user.type(input, 'angular[enter]')

    expect(screen.queryByText('angular')).toHaveAttribute('data-tags-input-item-text')

    await user.type(input, '[ArrowLeft]', { delay: 10 })
    await waitFor(() => expect(screen.getByText('angular')).toHaveAttribute('data-highlighted', ''))

    await user.type(input, '[Delete]')
    expect(screen.queryByText('angular')).not.toBeInTheDocument()
  })

  it('should submit each tag as its own value under name', async () => {
    const form = document.body.appendChild(document.createElement('form'))
    render(ComponentUnderTest, { props: { name: 'frameworks' }, container: form })
    expect(new FormData(form).getAll('frameworks')).toEqual(['react', 'solid', 'vue'])

    await user.click(screen.getByRole('button', { name: 'Remove tag solid' }))
    await waitFor(() => expect(new FormData(form).getAll('frameworks')).toEqual(['react', 'vue']))
  })

  it('should allow to modify an added item', async () => {
    render(ComponentUnderTest)

    const input = screen.getByPlaceholderText('Add tag')
    await user.type(input, 'angular[enter]', { delay: 10 })

    expect(screen.getByText('angular')).toBeInTheDocument()

    expect(await screen.findByText('angular')).toHaveAttribute('data-tags-input-item-text')

    await user.type(input, '[ArrowLeft]')
    await user.type(input, '[ArrowLeft]')
    await user.clear(input)
    await user.type(input, 'svelte', { delay: 10 })
    await user.keyboard('[Enter]')

    expect(await screen.findByText('svelte')).toBeInTheDocument()
  })

  it('should clear all item when clear all button is clicked', async () => {
    render(ComponentUnderTest)

    expect(screen.getByText('react')).toBeInTheDocument()
    expect(screen.getByText('solid')).toBeInTheDocument()
    expect(screen.getByText('vue')).toBeInTheDocument()

    await user.click(screen.getByText('Clear all'))

    expect(screen.queryByText('react')).not.toBeInTheDocument()
    expect(screen.queryByText('solid')).not.toBeInTheDocument()
    expect(screen.queryByText('vue')).not.toBeInTheDocument()
  })
})

describe('TagsInput / Field', () => {
  it('should set tags input as required', async () => {
    render(WithField, { props: { required: true } })
    expect(screen.getAllByRole('textbox', { hidden: true })[1]).toBeRequired()
  })

  it('should set tags input as disabled', async () => {
    render(WithField, { props: { disabled: true } })
    expect(screen.getAllByRole('textbox', { hidden: true })[1]).toBeDisabled()
  })

  it('should set tags input as readonly', async () => {
    render(WithField, { props: { readOnly: true } })
    expect(screen.getAllByRole('textbox', { hidden: true })[1]).toHaveAttribute('readonly')
  })

  it('should display helper text', async () => {
    render(WithField)
    expect(screen.getByText('Additional Info')).toBeInTheDocument()
  })

  it('should display error text when error is present', async () => {
    render(WithField, { props: { invalid: true } })
    expect(screen.getByText('Error Info')).toBeInTheDocument()
  })

  it('should focus on tags input when label is clicked', async () => {
    render(WithField)
    await user.click(screen.getByText(/label/i))
    expect(screen.getByRole('textbox', { name: /label/i })).toHaveFocus()
  })

  it('should not display error text when no error is present', async () => {
    render(WithField)
    expect(screen.getByText('Error Info')).not.toBeVisible()
  })

  it('should describe the input with the helper and error text', async () => {
    render(WithField, { props: { invalid: true } })
    expect(await screen.findByPlaceholderText('Add Framework')).toHaveAccessibleDescription(
      'Additional Info Error Info',
    )
  })
})
