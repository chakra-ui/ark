import '@ark-ui/web/color-picker'

import styles from 'styles/color-picker.module.css'

const channels = [
  { channel: 'lightness', label: 'L' },
  { channel: 'chroma', label: 'C' },
  { channel: 'hue', label: 'H' },
  { channel: 'alpha', label: 'A' },
]

const slider = ({ channel, label }: { channel: string; label: string }) => /* html */ `
  <div class="${styles.ChannelSliderRow}">
    <span class="${styles.ChannelSliderLabel}">${label}</span>
    <ark-color-picker-channel-slider class="${styles.ChannelSlider}" channel="${channel}">
      <ark-color-picker-transparency-grid class="${styles.TransparencyGrid}"></ark-color-picker-transparency-grid>
      <ark-color-picker-channel-slider-track class="${styles.ChannelSliderTrack}"></ark-color-picker-channel-slider-track>
      <ark-color-picker-channel-slider-thumb class="${styles.ChannelSliderThumb}"></ark-color-picker-channel-slider-thumb>
    </ark-color-picker-channel-slider>
  </div>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-color-picker class="${styles.Root}" inline default-format="oklch" default-value="oklch(65% 0.18 30)">
    <div class="hstack">
      <div class="${styles.Swatch}">
        <ark-color-picker-transparency-grid class="${styles.TransparencyGrid}"></ark-color-picker-transparency-grid>
        <ark-color-picker-value-swatch class="${styles.ValueSwatch}"></ark-color-picker-value-swatch>
      </div>
      <ark-color-picker-value-text class="${styles.ValueText}"></ark-color-picker-value-text>
      <ark-color-picker-format-select><select class="${styles.FormatSelect}"></select></ark-color-picker-format-select>
    </div>
    <ark-color-picker-view class="${styles.View}" format="oklch">${channels.map(slider).join('')}</ark-color-picker-view>
  </ark-color-picker>`
}
