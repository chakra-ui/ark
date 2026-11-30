import { createListCollection, createListSelection } from '@ark-ui/web/collection'
import styles from 'styles/list-selection.module.css'

export function mount(root: HTMLElement) {
  const collection = createListCollection({
    items: [
      { label: 'React', value: 'react' },
      { label: 'Vue', value: 'vue' },
      { label: 'Angular', value: 'angular' },
      { label: 'Svelte', value: 'svelte' },
    ],
  })

  const selection = createListSelection({ collection })

  root.innerHTML = /* html */ `
  <div class="${styles.Root}">
    <output></output>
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

  const output = root.querySelector('output')!
  const labels = Array.from(root.querySelectorAll<HTMLLabelElement>('label[data-value]'))

  const update = () => {
    output.textContent = `Selected: ${selection.selectedValues.join(', ') || 'None'}`
    for (const label of labels) {
      const selected = selection.isSelected(label.dataset.value!)
      label.toggleAttribute('data-selected', selected)
      label.querySelector('input')!.checked = selected
    }
  }

  for (const label of labels) {
    label.querySelector('input')!.addEventListener('change', () => selection.select(label.dataset.value!))
  }

  selection.subscribe(update)
  update()
}
