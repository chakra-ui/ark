import '@ark-ui/web/autocomplete'

import styles from 'styles/autocomplete.module.css'

const modes = ['list', 'both', 'inline', 'none']

const states = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware']

const item = (label: string) => /* html */ `
  <ark-autocomplete-item class="${styles.Item}" value="${label}">
    <ark-autocomplete-item-text class="${styles.ItemText}">${label}</ark-autocomplete-item-text>
  </ark-autocomplete-item>`

const radio = (mode: string) => /* html */ `
  <label class="hstack">
    <input type="radio" name="mode" value="${mode}" ${mode === 'both' ? 'checked' : ''} />
    ${mode}
  </label>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div class="stack">
    <fieldset class="hstack">
      <legend class="${styles.Label}">Mode</legend>
      ${modes.map(radio).join('')}
    </fieldset>
    <ark-autocomplete class="${styles.Root}" mode="both">
      <ark-autocomplete-label class="${styles.Label}">State</ark-autocomplete-label>
      <ark-autocomplete-control class="${styles.Control}">
        <ark-autocomplete-input><input class="${styles.Input}" placeholder="Type a, then use the arrow keys" /></ark-autocomplete-input>
      </ark-autocomplete-control>
      <ark-autocomplete-positioner class="${styles.Positioner}">
        <ark-autocomplete-content class="${styles.Content}">
          <ark-autocomplete-list class="${styles.List}">${states.map(item).join('')}</ark-autocomplete-list>
        </ark-autocomplete-content>
      </ark-autocomplete-positioner>
    </ark-autocomplete>
  </div>`

  const autocomplete = root.querySelector('ark-autocomplete')!

  for (const input of root.querySelectorAll<HTMLInputElement>('input[name="mode"]')) {
    input.addEventListener('change', () => autocomplete.setAttribute('mode', input.value))
  }
}
