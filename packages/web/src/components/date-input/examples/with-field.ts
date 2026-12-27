import '@ark-ui/web/date-input'
import '@ark-ui/web/field'

import field from 'styles/field.module.css'
import styles from 'styles/date-input.module.css'

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-field class="${field.Root}">
    <ark-field-label><label class="${field.Label}">Trip dates</label></ark-field-label>
    <ark-date-input class="${styles.Root}" selection-mode="range">
      <ark-date-input-control class="${styles.Control}">
        <ark-date-input-segment-group class="${styles.SegmentGroup}" index="0">
          <template><ark-date-input-segment class="${styles.Segment}"></ark-date-input-segment></template>
        </ark-date-input-segment-group>
        <span>→</span>
        <ark-date-input-segment-group class="${styles.SegmentGroup}" index="1">
          <template><ark-date-input-segment class="${styles.Segment}"></ark-date-input-segment></template>
        </ark-date-input-segment-group>
      </ark-date-input-control>
      <ark-date-input-hidden-input index="0"></ark-date-input-hidden-input>
      <ark-date-input-hidden-input index="1"></ark-date-input-hidden-input>
    </ark-date-input>
    <ark-field-helper-text class="${field.HelperText}">Pick the first and last day</ark-field-helper-text>
    <ark-field-error-text class="${field.ErrorText}">Choose your trip dates</ark-field-error-text>
  </ark-field>`
}
