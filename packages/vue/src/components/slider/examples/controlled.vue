<script setup lang="ts">
import { Slider } from '@ark-ui/vue/slider'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/slider.module.css'

const presets = [
  { label: 'Eco', value: 18 },
  { label: 'Comfort', value: 21 },
]

const temperature = ref([20])
const saved = ref<number | null>(null)

const applyPreset = (value: number) => {
  temperature.value = [value]
  saved.value = value
}
</script>

<template>
  <div class="stack">
    <Slider.Root
      :class="styles.Root"
      :min="16"
      :max="30"
      :step="0.5"
      v-model="temperature"
      @value-change-end="(details) => (saved = details.value[0])"
    >
      <div :style="{ display: 'flex', justifyContent: 'space-between' }">
        <Slider.Label :class="styles.Label">Thermostat</Slider.Label>
        <span :class="styles.ValueText">{{ temperature[0] }} °C</span>
      </div>
      <Slider.Control :class="styles.Control">
        <Slider.Track :class="styles.Track">
          <Slider.Range :class="styles.Range" />
        </Slider.Track>
        <Slider.Thumb :index="0" :class="styles.Thumb">
          <Slider.HiddenInput />
        </Slider.Thumb>
      </Slider.Control>
    </Slider.Root>
    <div class="hstack">
      <button
        v-for="preset in presets"
        :key="preset.label"
        type="button"
        :class="button.Root"
        @click="applyPreset(preset.value)"
      >
        {{ preset.label }} · {{ preset.value }} °C
      </button>
    </div>
    <output>{{ saved === null ? 'Not saved yet' : `Saved ${saved} °C` }}</output>
  </div>
</template>
