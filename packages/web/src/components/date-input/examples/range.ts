import '@ark-ui/web/date-input'

import styles from 'styles/date-input.module.css'

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-date-input class="${styles.Root}" selection-mode="range">
    <ark-date-input-label class="${styles.Label}">Date Range</ark-date-input-label>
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
  </ark-date-input>`
}
