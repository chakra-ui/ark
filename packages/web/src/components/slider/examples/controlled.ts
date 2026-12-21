import '@ark-ui/web/slider'

import button from 'styles/button.module.css'
import styles from 'styles/slider.module.css'

const presets = [
  { label: 'Eco', value: 18 },
  { label: 'Comfort', value: 21 },
]

export function mount(root: HTMLElement) {
  const host = document.createElement('div')
  host.className = 'stack'
  host.innerHTML = /* html */ `
    <ark-slider class="${styles.Root}" min="16" max="30" step="0.5" value="20">
      <div style="display: flex; justify-content: space-between">
        <ark-slider-label class="${styles.Label}">Thermostat</ark-slider-label>
        <span class="${styles.ValueText}">20 °C</span>
      </div>
      <ark-slider-control class="${styles.Control}">
        <ark-slider-track class="${styles.Track}"><ark-slider-range class="${styles.Range}"></ark-slider-range></ark-slider-track>
        <ark-slider-thumb class="${styles.Thumb}" index="0"><ark-slider-hidden-input></ark-slider-hidden-input></ark-slider-thumb>
      </ark-slider-control>
    </ark-slider>
    <div class="hstack">
      ${presets
        .map(
          (preset) =>
            /* html */ `<button type="button" class="${button.Root}" data-value="${preset.value}">${preset.label} · ${preset.value} °C</button>`,
        )
        .join('')}
    </div>
    <output>Not saved yet</output>`

  const slider = host.querySelector('ark-slider')!
  const valueText = host.querySelector('span')!
  const output = host.querySelector('output')!

  const setTemperature = (value: number) => {
    slider.setAttribute('value', String(value))
    valueText.textContent = `${value} °C`
  }

  const setSaved = (value: number) => {
    output.textContent = `Saved ${value} °C`
  }

  slider.addEventListener('valuechange', (event) => setTemperature(event.detail.value[0]))
  slider.addEventListener('valuechangeend', (event) => setSaved(event.detail.value[0]))

  host.querySelectorAll<HTMLButtonElement>('button[data-value]').forEach((buttonEl) => {
    buttonEl.addEventListener('click', () => {
      const value = Number(buttonEl.dataset.value)
      setTemperature(value)
      setSaved(value)
    })
  })

  root.replaceChildren(host)
}
