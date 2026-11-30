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
    <output></output>
    ${collection.items
      .map(
        (item) => /* html */ `
    <label class="${styles.Item}" data-value="${item.value}">
      <input type="checkbox" class="${styles.Checkbox}" readonly />
      <span class="${styles.ItemText}">${item.label}</span>
    </label>`,
      )
      .join('')}
    <p class="${styles.HelperText}">Click to select • Shift+Click for range • Cmd/Ctrl+Click to toggle</p>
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

  const handleItemClick = (value: string, event: MouseEvent) => {
    if (event.shiftKey && selection.firstSelectedValue) {
      selection.extend(selection.firstSelectedValue, value)
    } else if (event.ctrlKey || event.metaKey) {
      selection.toggle(value)
    } else {
      selection.replace(value)
    }
  }

  for (const label of labels) {
    const input = label.querySelector('input')!
    label.addEventListener('click', (event) => {
      if (event.target !== input) event.preventDefault()
      handleItemClick(label.dataset.value!, event)
    })
  }

  selection.subscribe(update)
  update()
}
