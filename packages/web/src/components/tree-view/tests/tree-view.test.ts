import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'

import { mount as AsyncLoading } from '../examples/async-loading.js'
import { mount as Virtualized } from '../examples/virtualized.js'
import { mount } from '../../../test-utils.js'
import { createTreeCollection } from '@ark-ui/web/tree-view'

const user = userEvent.setup()

const texts = (elements: Iterable<Element>) => Array.from(elements, (element) => element.textContent?.trim())

interface File {
  id: string
  name: string
  files?: File[]
}

test('nodes render from the collection property and update when it is replaced', async () => {
  mount((root) => {
    root.innerHTML = /* html */ `
      <ark-tree-view default-expanded-value="docs">
        <ark-tree-view-tree></ark-tree-view-tree>
      </ark-tree-view>`
  })
  const treeView = document.querySelector('ark-tree-view')!
  const nodeTexts = () => texts(document.querySelectorAll('ark-tree-view-node-text'))

  treeView.collection = createTreeCollection<File>({
    rootNode: {
      id: 'root',
      name: '',
      files: [
        { id: 'docs', name: 'Docs', files: [{ id: 'docs/intro', name: 'Intro' }] },
        { id: 'readme', name: 'README' },
      ],
    },
    nodeToValue: (node) => node.id,
    nodeToString: (node) => node.name,
    nodeToChildren: (node) => node.files ?? [],
  })

  await waitFor(() => expect(nodeTexts()).toEqual(['Docs', 'Intro', 'README']))
  await waitFor(() => expect(screen.getByText('Intro', { exact: true })).toBeVisible())
  expect(document.querySelectorAll('ark-tree-view-node-group[value="docs"]')).toHaveLength(1)

  treeView.collection = createTreeCollection({
    rootNode: { value: 'root', label: '', children: [{ value: 'changelog', label: 'CHANGELOG' }] },
  })

  await waitFor(() => expect(nodeTexts()).toEqual(['CHANGELOG']))
})

test('expanding a branch loads its children', async () => {
  mount(AsyncLoading)

  await user.click(await screen.findByText('src', { exact: true }))

  await waitFor(() => expect(screen.getByText('index.ts', { exact: true })).toBeVisible())
  expect(document.querySelector('output')).toHaveTextContent('Files loaded.')
})

test('getVisibleNodes lists the nodes under expanded branches only', async () => {
  mount((root) => {
    root.innerHTML = /* html */ `
      <ark-tree-view>
        <ark-tree-view-tree></ark-tree-view-tree>
      </ark-tree-view>`
  })
  const treeView = document.querySelector('ark-tree-view')!
  const values = () => treeView.getVisibleNodes().map(({ node }) => node.value)

  expect(treeView.getVisibleNodes()).toEqual([])

  treeView.collection = createTreeCollection({
    rootNode: {
      value: 'root',
      label: '',
      children: [
        { value: 'docs', label: 'Docs', children: [{ value: 'docs/intro', label: 'Intro' }] },
        { value: 'readme', label: 'README' },
      ],
    },
  })
  await treeView.ready

  expect(values()).toEqual(['docs', 'readme'])
  expect(treeView.getVisibleNodes()[0].indexPath).toEqual([0])

  treeView.expand(['docs'])

  await waitFor(() => expect(values()).toEqual(['docs', 'docs/intro', 'readme']))
  expect(treeView.getVisibleNodes()[1].indexPath).toEqual([0, 0])
})

test('a virtualized tree renders a window of the visible nodes and follows expand and collapse', async () => {
  mount(Virtualized)
  const label = document.querySelector('ark-tree-view-label')!
  const rows = () => document.querySelectorAll('ark-tree-view-node')

  await waitFor(() => expect(label).toHaveTextContent('Virtualized Tree (50 visible nodes)'))
  await waitFor(() => expect(screen.getByText('folder-0', { exact: true })).toBeInTheDocument())
  expect(rows()[0]).toHaveAttribute('role', 'row')
  expect(rows()[0]).toHaveAttribute('aria-expanded', 'false')

  await user.click(screen.getByRole('button', { name: 'Expand all' }))

  await waitFor(() => expect(label).toHaveTextContent('Virtualized Tree (1050 visible nodes)'))
  await waitFor(() => expect(screen.getByText('file-0-0.ts', { exact: true })).toBeInTheDocument())
  expect(rows().length).toBeLessThan(100)

  await user.click(screen.getByRole('button', { name: 'Collapse all' }))

  await waitFor(() => expect(label).toHaveTextContent('Virtualized Tree (50 visible nodes)'))
  await waitFor(() => expect(screen.queryByText('file-0-0.ts', { exact: true })).not.toBeInTheDocument())
})
