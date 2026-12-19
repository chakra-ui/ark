import '@ark-ui/web/slider'

import styles from 'styles/slider.module.css'

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-slider class="${styles.Root}" default-value="20,80">
    <ark-slider-label class="${styles.Label}">Price range</ark-slider-label>
    <ark-slider-control class="${styles.Control}">
      <ark-slider-track class="${styles.Track}"><ark-slider-range class="${styles.Range}"></ark-slider-range></ark-slider-track>
      <ark-slider-thumb class="${styles.Thumb}" index="0" disabled><ark-slider-hidden-input></ark-slider-hidden-input></ark-slider-thumb>
      <ark-slider-thumb class="${styles.Thumb}" index="1"><ark-slider-hidden-input></ark-slider-hidden-input></ark-slider-thumb>
    </ark-slider-control>
  </ark-slider>`
}
