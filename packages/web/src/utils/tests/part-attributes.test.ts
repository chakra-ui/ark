import { screen, waitFor } from '@testing-library/dom'

import '@ark-ui/web/tabs'
import '@ark-ui/web/toolbar'

const tick = () => new Promise((resolve) => setTimeout(resolve, 20))

async function mountToolbar() {
  document.body.innerHTML = /* html */ `
    <ark-toolbar aria-label="History">
      <ark-toolbar-group value="history" aria-label="History">
        <ark-toolbar-item value="undo"><button>Undo</button></ark-toolbar-item>
        <ark-toolbar-item value="redo"><button>Redo</button></ark-toolbar-item>
      </ark-toolbar-group>
    </ark-toolbar>`
  const toolbar = document.querySelector('ark-toolbar')!
  await toolbar.ready
  return toolbar
}

test('a part updates when its attribute changes', async () => {
  await mountToolbar()
  const item = document.querySelector('ark-toolbar-item[value=redo]')!
  const redo = screen.getByRole('button', { name: 'Redo' })

  item.setAttribute('disabled', '')
  await waitFor(() => expect(redo).toHaveAttribute('aria-disabled', 'true'))

  item.removeAttribute('disabled')
  await waitFor(() => expect(redo).not.toHaveAttribute('aria-disabled'))
})

test('a part attribute change reaches the machine', async () => {
  document.body.innerHTML = /* html */ `
    <ark-tabs default-value="one">
      <ark-tabs-list>
        <ark-tabs-trigger value="one"><button>One</button></ark-tabs-trigger>
        <ark-tabs-trigger value="two"><button>Two</button></ark-tabs-trigger>
      </ark-tabs-list>
    </ark-tabs>`
  await document.querySelector('ark-tabs')!.ready
  await tick()
  const trigger = document.querySelector('ark-tabs-trigger[value=two]')!

  trigger.setAttribute('disabled', '')
  await tick()

  expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('data-disabled')
})

test('many changes in one tick cost no more renders than one change', async () => {
  const renders = async (count: number) => {
    const toolbar = await mountToolbar()
    const render = vi.spyOn(toolbar, 'render')
    const items = Array.from(document.querySelectorAll('ark-toolbar-item')).slice(0, count)
    for (const item of items) item.setAttribute('disabled', '')
    await tick()
    return render.mock.calls.length
  }

  const one = await renders(1)
  const both = await renders(2)

  expect(one).toBeGreaterThan(0)
  expect(both).toBe(one)
})

test('writing the same value does not render', async () => {
  const toolbar = await mountToolbar()
  const item = document.querySelector('ark-toolbar-item[value=redo]')!
  item.setAttribute('disabled', '')
  await tick()
  const render = vi.spyOn(toolbar, 'render')

  item.setAttribute('disabled', '')
  await tick()

  expect(render).not.toHaveBeenCalled()
})

test('a part that renders onto itself does not loop', async () => {
  const toolbar = await mountToolbar()
  const group = document.querySelector('ark-toolbar-group')!
  const render = vi.spyOn(toolbar, 'render')

  group.setAttribute('disabled', '')
  await waitFor(() => expect(group).toHaveAttribute('aria-disabled', 'true'))
  await tick()
  const settled = render.mock.calls.length
  await tick()

  expect(render.mock.calls.length).toBe(settled)
  expect(settled).toBeLessThanOrEqual(2)
})
