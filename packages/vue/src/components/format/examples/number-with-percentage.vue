<script setup lang="ts">
import { Format } from '@ark-ui/vue/format'
import styles from 'styles/format.module.css'
</script>

<template>
  <span :class="styles.Value">
    <Format.Number
      :value="0.145"
      format-style="percent"
      :format-maximum-fraction-digits="2"
      :format-minimum-fraction-digits="2"
    />
  </span>
</template>
