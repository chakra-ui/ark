import { ColorPicker, parseColor } from '@ark-ui/solid/color-picker'
import { For } from 'solid-js'
import styles from 'styles/color-picker.module.css'

const channels = [
  { channel: 'lightness', label: 'L' },
  { channel: 'chroma', label: 'C' },
  { channel: 'hue', label: 'H' },
  { channel: 'alpha', label: 'A' },
] as const

export const Oklch = () => (
  <ColorPicker.Root class={styles.Root} inline defaultFormat="oklch" defaultValue={parseColor('oklch(65% 0.18 30)')}>
    <div class="hstack">
      <div class={styles.Swatch}>
        <ColorPicker.TransparencyGrid class={styles.TransparencyGrid} />
        <ColorPicker.ValueSwatch class={styles.ValueSwatch} />
      </div>
      <ColorPicker.ValueText class={styles.ValueText} />
      <ColorPicker.FormatSelect class={styles.FormatSelect} />
    </div>
    <ColorPicker.View class={styles.View} format="oklch">
      <For each={channels}>
        {(item) => (
          <div class={styles.ChannelSliderRow}>
            <span class={styles.ChannelSliderLabel}>{item.label}</span>
            <ColorPicker.ChannelSlider class={styles.ChannelSlider} channel={item.channel}>
              <ColorPicker.TransparencyGrid class={styles.TransparencyGrid} />
              <ColorPicker.ChannelSliderTrack class={styles.ChannelSliderTrack} />
              <ColorPicker.ChannelSliderThumb class={styles.ChannelSliderThumb} />
            </ColorPicker.ChannelSlider>
          </div>
        )}
      </For>
    </ColorPicker.View>
  </ColorPicker.Root>
)
