import '@ark-ui/web/tooltip'

import styles from 'styles/tooltip.module.css'

export function mount(root: HTMLElement) {
  const host = document.createElement('div')
  host.className = styles.Publish
  host.innerHTML = /* html */ `
    <input class="${styles.TitleInput}" placeholder="Post title" aria-label="Post title" />
    <ark-tooltip>
      <ark-tooltip-trigger><button class="${styles.Trigger}" aria-disabled="true">Publish</button></ark-tooltip-trigger>
      <ark-tooltip-positioner class="${styles.Positioner}">
        <ark-tooltip-content class="${styles.Content}">Add a title before publishing</ark-tooltip-content>
      </ark-tooltip-positioner>
    </ark-tooltip>`

  const input = host.querySelector('input')!
  const tooltip = host.querySelector('ark-tooltip')!
  const button = host.querySelector('button')!
  const blocked = () => input.value.trim() === ''

  input.addEventListener('input', () => {
    button.textContent = 'Publish'
    button.setAttribute('aria-disabled', String(blocked()))
    tooltip.toggleAttribute('disabled', !blocked())
  })
  button.addEventListener('click', () => {
    if (!blocked()) button.textContent = 'Published'
  })
  root.replaceChildren(host)
}
