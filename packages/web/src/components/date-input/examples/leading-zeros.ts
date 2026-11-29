import '@ark-ui/web/date-input'

import styles from 'styles/date-input.module.css'

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div class="stack">
    <label class="${styles.CheckboxLabel}">
      <input class="${styles.Checkbox}" type="checkbox" checked />
      Force leading zeros
    </label>
    <ark-date-input class="${styles.Root}" default-value="2024-06-05" should-force-leading-zeros>
      <ark-date-input-label class="${styles.Label}">Date</ark-date-input-label>
      <ark-date-input-control class="${styles.Control}">
        <ark-date-input-segment-group class="${styles.SegmentGroup}">
          <template><ark-date-input-segment class="${styles.Segment}"></ark-date-input-segment></template>
        </ark-date-input-segment-group>
      </ark-date-input-control>
      <ark-date-input-hidden-input></ark-date-input-hidden-input>
    </ark-date-input>
  </div>`
  const checkbox = root.querySelector('input[type="checkbox"]') as HTMLInputElement
  const dateInput = root.querySelector('ark-date-input') as HTMLElement
  checkbox.addEventListener('change', () => dateInput.toggleAttribute('should-force-leading-zeros', checkbox.checked))
}
