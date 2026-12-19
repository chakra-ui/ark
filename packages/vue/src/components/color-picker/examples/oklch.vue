<script setup lang="ts">
import { ColorPicker, parseColor } from '@ark-ui/vue/color-picker'
import styles from 'styles/color-picker.module.css'

const channels = [
  { channel: 'lightness', label: 'L' },
  { channel: 'chroma', label: 'C' },
  { channel: 'hue', label: 'H' },
  { channel: 'alpha', label: 'A' },
] as const
</script>

<template>
  <ColorPicker.Root
    :class="styles.Root"
    inline
    default-format="oklch"
    :default-value="parseColor('oklch(65% 0.18 30)')"
  >
    <div class="hstack">
      <div :class="styles.Swatch">
        <ColorPicker.TransparencyGrid :class="styles.TransparencyGrid" />
        <ColorPicker.ValueSwatch :class="styles.ValueSwatch" />
      </div>
      <ColorPicker.ValueText :class="styles.ValueText" />
      <ColorPicker.FormatSelect :class="styles.FormatSelect" />
    </div>
    <ColorPicker.View :class="styles.View" format="oklch">
      <div v-for="{ channel, label } in channels" :key="channel" :class="styles.ChannelSliderRow">
        <span :class="styles.ChannelSliderLabel">{{ label }}</span>
        <ColorPicker.ChannelSlider :class="styles.ChannelSlider" :channel="channel">
          <ColorPicker.TransparencyGrid :class="styles.TransparencyGrid" />
          <ColorPicker.ChannelSliderTrack :class="styles.ChannelSliderTrack" />
          <ColorPicker.ChannelSliderThumb :class="styles.ChannelSliderThumb" />
        </ColorPicker.ChannelSlider>
      </div>
    </ColorPicker.View>
  </ColorPicker.Root>
</template>
