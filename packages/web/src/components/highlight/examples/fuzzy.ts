import '@ark-ui/web/highlight'

import field from 'styles/field.module.css'
import styles from 'styles/highlight.module.css'

const branches = ['main', 'feat/billing-portal', 'fix/login-redirect', 'chore/upgrade-deps', 'feat/dark-mode-toggle']

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <div class="${styles.Root}">
      <input class="${field.Input}" type="text" aria-label="Filter branches" placeholder="Filter branches..." value="fxlg" />
      <ul class="${styles.List}">
        ${branches.map((branch) => `<li><ark-highlight-fuzzy query="fxlg">${branch}</ark-highlight-fuzzy></li>`).join('')}
      </ul>
    </div>`

  const highlights = root.querySelectorAll('ark-highlight-fuzzy')

  root.querySelector('input')!.addEventListener('input', (event) => {
    for (const highlight of highlights) highlight.query = (event.target as HTMLInputElement).value
  })
}
