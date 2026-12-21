import { Slider } from '@ark-ui/react/slider'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/slider.module.css'

const presets = [
  { label: 'Eco', value: 18 },
  { label: 'Comfort', value: 21 },
]

export const Controlled = () => {
  const [temperature, setTemperature] = useState([20])
  const [saved, setSaved] = useState<number | null>(null)

  const applyPreset = (value: number) => {
    setTemperature([value])
    setSaved(value)
  }

  return (
    <div className="stack">
      <Slider.Root
        className={styles.Root}
        min={16}
        max={30}
        step={0.5}
        value={temperature}
        onValueChange={(details) => setTemperature(details.value)}
        onValueChangeEnd={(details) => setSaved(details.value[0])}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Slider.Label className={styles.Label}>Thermostat</Slider.Label>
          <span className={styles.ValueText}>{temperature[0]} °C</span>
        </div>
        <Slider.Control className={styles.Control}>
          <Slider.Track className={styles.Track}>
            <Slider.Range className={styles.Range} />
          </Slider.Track>
          <Slider.Thumb index={0} className={styles.Thumb}>
            <Slider.HiddenInput />
          </Slider.Thumb>
        </Slider.Control>
      </Slider.Root>
      <div className="hstack">
        {presets.map((preset) => (
          <button key={preset.label} type="button" className={button.Root} onClick={() => applyPreset(preset.value)}>
            {preset.label} · {preset.value} °C
          </button>
        ))}
      </div>
      <output>{saved === null ? 'Not saved yet' : `Saved ${saved} °C`}</output>
    </div>
  )
}
