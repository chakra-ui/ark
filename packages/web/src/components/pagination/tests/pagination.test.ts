import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'
import { PaginationModel } from '@zag-js/testing/vitest'

import { mount as Basic } from '../examples/basic.js'
import { mount as Controlled } from '../examples/controlled.js'
import { mount as Customized } from '../examples/customized.js'
import { mount as DataSlicing } from '../examples/data-slicing.js'
import { mount as Link } from '../examples/link.js'
import { mount as PageSizeControl } from '../examples/page-size-control.js'
import { mount as WithEdges } from '../examples/with-edges.js'
import { mount } from '../../../test-utils.js'

const user = userEvent.setup()

const pagination = () => document.querySelector('ark-pagination')!

const page = (value: number) => screen.getByRole('button', { name: new RegExp(`(^|, )page ${value}$`) })

const trigger = (part: string) => document.querySelector<HTMLElement>(`ark-pagination-${part}-trigger > *`)!

const current = () => document.querySelector('[aria-current="page"]')

const visible = () =>
  Array.from(
    document.querySelectorAll('ark-pagination-item[data-rendered], ark-pagination-ellipsis[data-rendered]'),
    (el) => (el.localName === 'ark-pagination-ellipsis' ? '…' : el.getAttribute('value')),
  )

const start = (example: (root: HTMLElement) => void, attributes: Record<string, string>) =>
  mount((container) => {
    example(container)
    const el = container.querySelector('ark-pagination')!
    for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, value)
  })

test('the first page starts current with the previous trigger disabled', async () => {
  const model = new PaginationModel({ element: mount(Basic) })

  await model.seeItemIsCurrent(1)
  expect(pagination()).toHaveAttribute('aria-label', 'pagination')
  await model.dontSeeItemIsCurrent(2)
  expect(page(1)).toHaveTextContent('1')
  await model.seeTriggerIsDisabled('previous')
  await model.dontSeeTriggerIsDisabled('next')
  expect(screen.getByRole('button', { name: 'last page, page 500' })).toHaveTextContent('500')
  expect(visible()).toEqual(['1', '2', '3', '4', '5', '6', '7', '…', '500'])
})

test('clicking a page makes it current, reports it through pagechange and keeps focus', async () => {
  const model = new PaginationModel({ element: mount(Basic) })
  const changed = vi.fn()
  pagination().addEventListener('pagechange', (event) => changed((event as CustomEvent).detail.page))
  await model.seeItemIsCurrent(1)

  await model.clickItem(5)

  await model.seeItemIsCurrent(5)
  await waitFor(() => expect(changed).toHaveBeenLastCalledWith(5))
  await model.dontSeeItemIsCurrent(1)
  await model.seeItemIsFocused(5)
  expect(pagination()).toHaveProperty('page', 5)
  await model.dontSeeTriggerIsDisabled('previous')
})

test('the next and previous triggers step through the pages', async () => {
  const model = new PaginationModel({ element: mount(Basic) })
  await model.seeItemIsCurrent(1)

  await model.clickTrigger('next')
  await model.seeItemIsCurrent(2)

  await model.clickTrigger('next')
  await model.seeItemIsCurrent(3)

  await model.clickTrigger('previous')
  await model.seeItemIsCurrent(2)
  expect(current()).toBe(page(2))
})

test('Enter on the next and previous triggers steps through the pages and keeps focus', async () => {
  const model = new PaginationModel({ element: mount(Basic), interactionType: 'keyboard' })
  await model.seeItemIsCurrent(1)

  await model.clickTrigger('next')
  await model.seeItemIsCurrent(2)
  await model.seeTriggerIsFocused('next')

  await model.clickTrigger('previous')
  await model.seeItemIsCurrent(1)
  await model.seeTriggerIsFocused('previous')
})

test('a middle page shows an ellipsis on both sides of its siblings', async () => {
  const model = new PaginationModel({ element: start(Basic, { 'default-page': '250' }) })

  await model.seeItemIsCurrent(250)
  expect(visible()).toEqual(['1', '…', '248', '249', '250', '251', '252', '…', '500'])
  expect(document.querySelectorAll('ark-pagination-ellipsis[data-rendered]')).toHaveLength(2)
})

test('the first and last triggers jump to the edges and disable at them', async () => {
  const model = new PaginationModel({ element: mount(WithEdges) })
  await model.seeItemIsCurrent(1)
  await model.seeTriggerIsDisabled('first')
  expect(trigger('first')).toHaveAttribute('aria-label', 'first page')

  await model.clickTrigger('last')

  await model.seeItemIsCurrent(250)
  await model.seeTriggerIsDisabled('last')
  await model.seeTriggerIsDisabled('next')
  await model.dontSeeTriggerIsDisabled('first')
  await model.dontSeeTriggerIsDisabled('previous')

  await model.clickTrigger('first')

  await model.seeItemIsCurrent(1)
  await model.seeTriggerIsDisabled('first')
})

test('a page-size attribute set after mount recomputes the total pages', async () => {
  mount(Basic)
  await waitFor(() => expect(screen.getByRole('button', { name: 'last page, page 500' })).toBeInTheDocument())

  pagination().setAttribute('page-size', '100')

  await waitFor(() => expect(screen.getByRole('button', { name: 'last page, page 50' })).toBeInTheDocument())
  expect(screen.queryByRole('button', { name: /page 500/ })).not.toBeInTheDocument()
})

test('changing the page size through the api reports pagesizechange', async () => {
  mount(PageSizeControl)
  const changed = vi.fn()
  pagination().addEventListener('pagesizechange', (event) => changed((event as CustomEvent).detail.pageSize))
  await waitFor(() => expect(screen.getByText('Page 1 of 10')).toBeInTheDocument())

  await user.selectOptions(screen.getByRole('combobox'), '50')

  await waitFor(() => expect(screen.getByText('Page 1 of 2')).toBeInTheDocument())
  expect(changed).toHaveBeenLastCalledWith(50)
  expect(visible()).toEqual(['1', '2'])
})

test('a controlled pagination reports clicks and follows its page attribute', async () => {
  const model = new PaginationModel({ element: mount(Controlled) })
  const changed = vi.fn()
  pagination().addEventListener('pagechange', (event) => changed((event as CustomEvent).detail.page))
  await model.seeItemIsCurrent(1)

  await model.clickTrigger('next')

  await model.seeItemIsCurrent(2)
  await waitFor(() => expect(changed).toHaveBeenCalledWith(2))

  pagination().setAttribute('page', '7')

  await model.seeItemIsCurrent(7)
  expect(current()).toBe(page(7))
  await model.dontSeeTriggerIsDisabled('previous')
})

test('the link type renders anchors with page urls and disables the edge trigger', async () => {
  const model = new PaginationModel({ element: mount(Link) })
  const item = (value: number) => screen.getByRole('link', { name: new RegExp(`(^|, )page ${value}$`) })
  await model.seeItemIsCurrent(1)

  await model.seeItemHref(2, '/page=2')
  expect(item(2).localName).toBe('a')
  await model.seeTriggerHref('next', '/page=2')
  await model.seeTriggerIsDisabled('previous')
  await model.dontSeeTriggerHref('previous')
  expect(trigger('previous')).toHaveAttribute('role', 'link')
})

test('translations relabel the triggers and items', async () => {
  const model = new PaginationModel({ element: mount(Customized) })

  await model.seeItemIsCurrent(1)
  expect(screen.getByRole('button', { name: 'Page 1' })).toHaveAttribute('aria-current', 'page')
  expect(trigger('next')).toHaveAccessibleName('Next')
  expect(trigger('previous')).toHaveAccessibleName('Prev')
})

test('the api slices the data for the current page', async () => {
  const model = new PaginationModel({ element: mount(DataSlicing) })
  await waitFor(() => expect(screen.getByText('Emma Wilson')).toBeInTheDocument())
  expect(screen.queryByText('Ethan Garcia')).not.toBeInTheDocument()

  await model.clickItem(2)

  await waitFor(() => expect(screen.getByText('Ethan Garcia')).toBeInTheDocument())
  expect(screen.queryByText('Emma Wilson')).not.toBeInTheDocument()
  expect(visible()).toEqual(['1', '2', '3', '4'])
})
