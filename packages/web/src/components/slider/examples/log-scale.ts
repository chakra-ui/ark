import '@ark-ui/web/slider'

import styles from 'styles/slider.module.css'

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-slider class="${styles.Root}" min="20" max="20000" default-value="440" scale="log">
    <div style="display: flex; justify-content: space-between">
      <ark-slider-label class="${styles.Label}">Frequency</ark-slider-label>
      <ark-slider-value-text class="${styles.ValueText}">440 Hz</ark-slider-value-text>
    </div>
    <ark-slider-control class="${styles.Control}">
      <ark-slider-track class="${styles.Track}"><ark-slider-range class="${styles.Range}"></ark-slider-range></ark-slider-track>
      <ark-slider-thumb class="${styles.Thumb}" index="0"><ark-slider-hidden-input></ark-slider-hidden-input></ark-slider-thumb>
    </ark-slider-control>
  </ark-slider>`

  const valueText = root.querySelector('ark-slider-value-text')!
  root.querySelector('ark-slider')!.addEventListener('valuechange', (event) => {
    valueText.textContent = `${event.detail.value[0]} Hz`
  })
}
