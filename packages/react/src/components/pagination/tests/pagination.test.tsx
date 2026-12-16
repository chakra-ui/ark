import { act, render, screen } from '@testing-library/react'
import { PaginationModel } from '@zag-js/testing/vitest'
import { axe } from 'vitest-axe'
import { ComponentUnderTest } from './basic.tsx'
import { ComponentUnderTest as LinkComponentUnderTest } from './link.tsx'

describe('Pagination', () => {
  it('should have no a11y violations', async () => {
    const { container } = await act(async () => render(<ComponentUnderTest count={100} pageSize={10} />))
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should update page when item is clicked', async () => {
    const { container } = render(<ComponentUnderTest count={100} pageSize={10} />)
    const pagination = new PaginationModel({ element: container })

    await pagination.dontSeeItemIsCurrent(2)

    await pagination.clickItem(2)
    await pagination.seeItemIsCurrent(2)
  })

  it('should update page when next button is clicked', async () => {
    const { container } = render(<ComponentUnderTest count={100} pageSize={10} />)
    const pagination = new PaginationModel({ element: container })

    await pagination.seeItemIsCurrent(1)

    await pagination.clickTrigger('next')

    await pagination.seeItemIsCurrent(2)
  })

  it('should update page when prev button is clicked', async () => {
    const { container } = render(<ComponentUnderTest count={100} pageSize={10} />)
    const pagination = new PaginationModel({ element: container })

    await pagination.clickItem(2)
    await pagination.seeItemIsCurrent(2)

    await pagination.clickTrigger('previous')

    await pagination.seeItemIsCurrent(1)
  })

  it('should move between pages with Enter on next and previous', async () => {
    const { container } = render(<ComponentUnderTest count={100} pageSize={10} />)
    const pagination = new PaginationModel({ element: container, interactionType: 'keyboard' })

    await pagination.seeTriggerIsDisabled('previous')

    await pagination.clickTrigger('next')
    await pagination.seeItemIsCurrent(2)
    await pagination.seeTriggerIsFocused('next')
    await pagination.dontSeeTriggerIsDisabled('previous')

    await pagination.clickTrigger('previous')
    await pagination.seeItemIsCurrent(1)
  })

  it('should render items and triggers as buttons by default', async () => {
    render(<ComponentUnderTest count={100} pageSize={10} />)

    expect(screen.getByLabelText('page 2')).toHaveProperty('tagName', 'BUTTON')
    expect(screen.getByText(/next/i)).toHaveProperty('tagName', 'BUTTON')
  })

  it('should render items and triggers as links when type is link', async () => {
    const { container } = render(<LinkComponentUnderTest count={100} pageSize={10} page={2} />)
    const pagination = new PaginationModel({ element: container })

    expect(screen.getByLabelText('page 3')).toHaveProperty('tagName', 'A')
    await pagination.seeItemHref(3, '/page/3')

    for (const [name, label, href] of [
      ['first', 'first page', '/page/1'],
      ['previous', 'previous page', '/page/1'],
      ['next', 'next page', '/page/3'],
      ['last', 'last page', '/page/10'],
    ] as const) {
      expect(screen.getByLabelText(label)).toHaveProperty('tagName', 'A')
      await pagination.seeTriggerHref(name, href)
    }
  })

  it('should accept anchor attributes on a link-typed trigger', async () => {
    render(<LinkComponentUnderTest count={100} pageSize={10} page={2} />)

    const nextTrigger = screen.getByLabelText('next page')
    expect(nextTrigger).toHaveAttribute('target', '_blank')
    expect(nextTrigger).toHaveAttribute('rel', 'noreferrer')
  })

  it('should have no a11y violations when type is link', async () => {
    const { container } = render(<LinkComponentUnderTest count={100} pageSize={10} page={2} />)
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })
})
