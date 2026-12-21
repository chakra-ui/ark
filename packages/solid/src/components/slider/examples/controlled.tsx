import { Slider } from '@ark-ui/solid/slider'
import { For, createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/slider.module.css'

const presets = [
  { label: 'Eco', value: 18 },
  { label: 'Comfort', value: 21 },
]

export const Controlled = () => {
  const [temperature, setTemperature] = createSignal([20])
  const [saved, setSaved] = createSignal<number | null>(null)

  const applyPreset = (value: number) => {
    setTemperature([value])
    setSaved(value)
  }

  return (
    <div class="stack">
      <Slider.Root
        class={styles.Root}
        min={16}
        max={30}
        step={0.5}
        value={temperature()}
        onValueChange={(details) => setTemperature(details.value)}
        onValueChangeEnd={(details) => setSaved(details.value[0])}
      >
        <div style={{ display: 'flex', 'justify-content': 'space-between' }}>
          <Slider.Label class={styles.Label}>Thermostat</Slider.Label>
          <span class={styles.ValueText}>{temperature()[0]} °C</span>
        </div>
        <Slider.Control class={styles.Control}>
          <Slider.Track class={styles.Track}>
            <Slider.Range class={styles.Range} />
          </Slider.Track>
          <Slider.Thumb index={0} class={styles.Thumb}>
            <Slider.HiddenInput />
          </Slider.Thumb>
        </Slider.Control>
      </Slider.Root>
      <div class="hstack">
        <For each={presets}>
          {(preset) => (
            <button type="button" class={button.Root} onClick={() => applyPreset(preset.value)}>
              {preset.label} · {preset.value} °C
            </button>
          )}
        </For>
      </div>
      <output>{saved() === null ? 'Not saved yet' : `Saved ${saved()} °C`}</output>
    </div>
  )
}
