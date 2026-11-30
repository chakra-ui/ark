import { createListCollection, createListSelection } from '@ark-ui/web/collection'
import styles from 'styles/list-selection.module.css'

export function mount(root: HTMLElement) {
  const collection = createListCollection({
    items: [
      { label: 'React', value: 'react' },
      { label: 'Vue', value: 'vue' },
      { label: 'Angular', value: 'angular' },
      { label: 'Svelte', value: 'svelte' },
      { label: 'Solid', value: 'solid' },
    ],
  })

  const selection = createListSelection({
    collection,
    selectionMode: 'multiple',
  })

  root.innerHTML = /* html */ `
  <div class="${styles.Root}">
    <div class="${styles.Header}">
      <span class="${styles.Count}"></span>
      <button type="button" class="${styles.SelectAllButton}"></button>
    </div>
    ${collection.items
      .map(
        (item) => /* html */ `
    <label class="${styles.Item}" data-value="${item.value}">
      <input type="checkbox" class="${styles.Checkbox}" />
      <span class="${styles.ItemText}">${item.label}</span>
    </label>`,
      )
      .join('')}
  </div>`

  const count = root.querySelector<HTMLElement>(`.${styles.Count}`)!
  const selectAll = root.querySelector('button')!
  const labels = Array.from(root.querySelectorAll<HTMLLabelElement>('label[data-value]'))

  const update = () => {
    count.textContent = `${selection.selectedValues.length} of ${collection.items.length} selected`
    selectAll.textContent = selection.isAllSelected() ? 'Deselect all' : 'Select all'
    for (const label of labels) {
      const selected = selection.isSelected(label.dataset.value!)
      label.toggleAttribute('data-selected', selected)
      label.querySelector('input')!.checked = selected
    }
  }

  selectAll.addEventListener('click', () => {
    if (selection.isAllSelected()) {
      selection.clear()
    } else {
      selection.setSelectedValues(collection.getValues())
    }
  })

  for (const label of labels) {
    label.querySelector('input')!.addEventListener('change', () => selection.select(label.dataset.value!))
  }

  selection.subscribe(update)
  update()
}
