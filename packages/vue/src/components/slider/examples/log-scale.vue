<script setup lang="ts">
import { Slider } from '@ark-ui/vue/slider'
import styles from 'styles/slider.module.css'
</script>

<template>
  <Slider.Root :class="styles.Root" :min="20" :max="20000" :default-value="[440]" scale="log">
    <div :style="{ display: 'flex', justifyContent: 'space-between' }">
      <Slider.Label :class="styles.Label">Frequency</Slider.Label>
      <Slider.ValueText :class="styles.ValueText">
        <Slider.Context v-slot="slider">{{ slider.value[0] }} Hz</Slider.Context>
      </Slider.ValueText>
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
</template>
