import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import BindableComponentUnderTest from './tests/segment-group-bindable.test.svelte'
import ComponentUnderTest from './tests/segment-group.test.svelte'

describe('SegmentGroup', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(ComponentUnderTest)

    expect(await axe(container)).toHaveNoViolations()
  })

  it('should label the group and render items as radio buttons', () => {
    render(ComponentUnderTest)

    expect(screen.getByRole('radiogroup')).toHaveAccessibleName('Framework')
    expect(screen.getByRole('radiogroup')).toHaveAttribute('aria-orientation', 'horizontal')
    expect(screen.getByRole('radio', { name: 'Solid' }).tagName).toBe('BUTTON')
  })

  it('should select an item when clicked and invoke onValueChange', async () => {
    const onValueChange = vi.fn()
    render(ComponentUnderTest, { props: { onValueChange } })

    await user.click(screen.getByRole('radio', { name: 'Solid' }))

    expect(screen.getByRole('radio', { name: 'Solid' })).toBeChecked()
    expect(screen.getByTestId('item-solid')).toHaveAttribute('data-state', 'checked')
    expect(onValueChange).toHaveBeenCalledWith({ value: 'solid' })
  })

  it('should not select a disabled item', async () => {
    const onValueChange = vi.fn()
    render(ComponentUnderTest, { props: { onValueChange } })

    await user.click(screen.getByRole('radio', { name: 'Svelte' }))

    expect(screen.getByRole('radio', { name: 'Svelte' })).not.toBeChecked()
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('should start from defaultValue', () => {
    render(ComponentUnderTest, { props: { defaultValue: 'vue' } })

    expect(screen.getByRole('radio', { name: 'Vue' })).toBeChecked()
  })

  it('should disable every item when the group is disabled', () => {
    render(ComponentUnderTest, { props: { disabled: true } })

    for (const radio of screen.getAllByRole('radio')) expect(radio).toBeDisabled()
  })

  it('should move the selection with arrow keys, Home and End', async () => {
    render(ComponentUnderTest, { props: { defaultValue: 'react' } })

    await user.click(screen.getByRole('radio', { name: 'React' }))
    await user.keyboard('{ArrowRight}')
    await waitFor(() => expect(screen.getByRole('radio', { name: 'Solid' })).toBeChecked())

    await user.keyboard('{End}')
    await waitFor(() => expect(screen.getByRole('radio', { name: 'Vue' })).toBeChecked())

    await user.keyboard('{Home}')
    await waitFor(() => expect(screen.getByRole('radio', { name: 'React' })).toBeChecked())
  })

  it('should set the segmented control data attributes it is built on', () => {
    render(ComponentUnderTest)

    expect(screen.getByRole('radiogroup')).toHaveAttribute('data-segmented-control-root')
    expect(screen.getByTestId('item-react')).toHaveAttribute('data-segmented-control-item')
    expect(screen.getByText('Framework')).toHaveAttribute('data-segmented-control-label')
  })

  it('should submit the value through one hidden input', async () => {
    const form = document.body.appendChild(document.createElement('form'))
    render(ComponentUnderTest, { target: form, props: { name: 'framework', defaultValue: 'vue' } })

    expect(form.querySelectorAll('input')).toHaveLength(1)
    expect(new FormData(form).get('framework')).toBe('vue')

    await user.click(screen.getByRole('radio', { name: 'Solid' }))
    await waitFor(() => expect(new FormData(form).get('framework')).toBe('solid'))
    form.remove()
  })

  it('should follow and write back bind:value', async () => {
    render(BindableComponentUnderTest)

    expect(screen.getByRole('radio', { name: 'react' })).toBeChecked()

    await user.click(screen.getByText('select vue'))
    await waitFor(() => expect(screen.getByRole('radio', { name: 'vue' })).toBeChecked())

    await user.click(screen.getByRole('radio', { name: 'solid' }))
    await waitFor(() => expect(screen.getByTestId('value')).toHaveTextContent('solid'))
  })
})
