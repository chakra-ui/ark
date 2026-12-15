import { render, screen } from '@testing-library/svelte'
import { PaginationModel } from '@zag-js/testing/vitest'
import { describe, expect, it } from 'vitest'
import BasicComponentUnderTest from './examples/basic.svelte'
import LinkComponentUnderTest from './tests/pagination-link.test.svelte'

describe('Pagination', () => {
  it('should render items and triggers as buttons by default', async () => {
    render(BasicComponentUnderTest)

    expect(screen.getByLabelText('page 2')).toHaveProperty('tagName', 'BUTTON')
    expect(screen.getByLabelText('next page')).toHaveProperty('tagName', 'BUTTON')
  })

  it('should update page when an item is clicked', async () => {
    const { container } = render(BasicComponentUnderTest)
    const pagination = new PaginationModel({ element: container })

    await pagination.seeItemIsCurrent(1)

    await pagination.clickItem(2)
    await pagination.seeItemIsCurrent(2)
    await pagination.dontSeeItemIsCurrent(1)
  })

  it('should move between pages with Enter on next and previous', async () => {
    const { container } = render(BasicComponentUnderTest)
    const pagination = new PaginationModel({ element: container, interactionType: 'keyboard' })

    await pagination.seeTriggerIsDisabled('previous')

    await pagination.clickTrigger('next')
    await pagination.seeItemIsCurrent(2)
    await pagination.seeTriggerIsFocused('next')

    await pagination.clickTrigger('previous')
    await pagination.seeItemIsCurrent(1)
  })

  it('should render items and triggers as links when type is link', async () => {
    const { container } = render(LinkComponentUnderTest)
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
    render(LinkComponentUnderTest)

    const nextTrigger = screen.getByLabelText('next page')
    expect(nextTrigger).toHaveAttribute('target', '_blank')
    expect(nextTrigger).toHaveAttribute('rel', 'noreferrer')
  })
})
