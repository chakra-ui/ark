<script lang="ts">
  import { Slider } from '@ark-ui/svelte/slider'
  import button from 'styles/button.module.css'
  import styles from 'styles/slider.module.css'

  const presets = [
    { label: 'Eco', value: 18 },
    { label: 'Comfort', value: 21 },
  ]

  let temperature = $state([20])
  let saved = $state<number | null>(null)

  const applyPreset = (value: number) => {
    temperature = [value]
    saved = value
  }
</script>

<div class="stack">
  <Slider.Root
    class={styles.Root}
    min={16}
    max={30}
    step={0.5}
    bind:value={temperature}
    onValueChangeEnd={(details) => (saved = details.value[0])}
  >
    <div style="display: flex; justify-content: space-between;">
      <Slider.Label class={styles.Label}>Thermostat</Slider.Label>
      <span class={styles.ValueText}>{temperature[0]} °C</span>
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
    {#each presets as preset (preset.label)}
      <button type="button" class={button.Root} onclick={() => applyPreset(preset.value)}>
        {preset.label} · {preset.value} °C
      </button>
    {/each}
  </div>
  <output>{saved === null ? 'Not saved yet' : `Saved ${saved} °C`}</output>
</div>
