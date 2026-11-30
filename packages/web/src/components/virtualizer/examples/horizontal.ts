import '@ark-ui/web/virtualizer'

import styles from 'styles/virtualizer.module.css'

const items = Array.from({ length: 10000 }, (_, index) => `${index + 1}`)

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-list-virtualizer class="${styles.RootHorizontal}" count="${items.length}" orientation="horizontal" estimated-size="80">
      <ark-list-virtualizer-content>
        <template><ark-list-virtualizer-item class="${styles.ItemHorizontal}"></ark-list-virtualizer-item></template>
      </ark-list-virtualizer-content>
    </ark-list-virtualizer>`

  root.querySelector('ark-list-virtualizer')!.renderItem = (element, item) => {
    element.textContent = items[item.index]
    element.classList.toggle(styles.ItemAlt, item.index % 2 === 1)
  }
}
