import '@ark-ui/web/autocomplete'

import button from 'styles/button.module.css'
import styles from 'styles/autocomplete.module.css'

const guides = ['accessibility', 'animation', 'composition', 'forms', 'styling', 'testing', 'theming']

const item = (label: string) => /* html */ `
  <ark-autocomplete-item class="${styles.Item}" value="${label}">
    <ark-autocomplete-item-text class="${styles.ItemText}">${label}</ark-autocomplete-item-text>
  </ark-autocomplete-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div class="stack">
    <form class="${styles.Form}">
      <ark-autocomplete class="${styles.Root}" name="q" submit-on-select>
        <ark-autocomplete-label class="${styles.Label}">Search guides</ark-autocomplete-label>
        <ark-autocomplete-control class="${styles.Control}">
          <ark-autocomplete-input><input class="${styles.Input}" type="search" placeholder="e.g. forms" /></ark-autocomplete-input>
        </ark-autocomplete-control>
        <ark-autocomplete-positioner class="${styles.Positioner}">
          <ark-autocomplete-content class="${styles.Content}">
            <ark-autocomplete-list class="${styles.List}">${guides.map(item).join('')}</ark-autocomplete-list>
          </ark-autocomplete-content>
        </ark-autocomplete-positioner>
      </ark-autocomplete>
      <button type="submit" class="${button.Root}">Search</button>
    </form>
    <output class="${styles.Output}">Searched for: nothing yet</output>
  </div>`

  const form = root.querySelector('form')!
  const output = root.querySelector('output')!

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    output.textContent = `Searched for: ${String(new FormData(form).get('q') ?? '')}`
  })
}
