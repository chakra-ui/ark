import { ColorPicker, parseColor } from '@ark-ui/react/color-picker'
import styles from 'styles/color-picker.module.css'

const channels = [
  { channel: 'lightness', label: 'L' },
  { channel: 'chroma', label: 'C' },
  { channel: 'hue', label: 'H' },
  { channel: 'alpha', label: 'A' },
] as const

export const Oklch = () => (
  <ColorPicker.Root
    className={styles.Root}
    inline
    defaultFormat="oklch"
    defaultValue={parseColor('oklch(65% 0.18 30)')}
  >
    <div className="hstack">
      <div className={styles.Swatch}>
        <ColorPicker.TransparencyGrid className={styles.TransparencyGrid} />
        <ColorPicker.ValueSwatch className={styles.ValueSwatch} />
      </div>
      <ColorPicker.ValueText className={styles.ValueText} />
      <ColorPicker.FormatSelect className={styles.FormatSelect} />
    </div>
    <ColorPicker.View className={styles.View} format="oklch">
      {channels.map(({ channel, label }) => (
        <div key={channel} className={styles.ChannelSliderRow}>
          <span className={styles.ChannelSliderLabel}>{label}</span>
          <ColorPicker.ChannelSlider className={styles.ChannelSlider} channel={channel}>
            <ColorPicker.TransparencyGrid className={styles.TransparencyGrid} />
            <ColorPicker.ChannelSliderTrack className={styles.ChannelSliderTrack} />
            <ColorPicker.ChannelSliderThumb className={styles.ChannelSliderThumb} />
          </ColorPicker.ChannelSlider>
        </div>
      ))}
    </ColorPicker.View>
  </ColorPicker.Root>
)
