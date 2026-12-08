<script setup lang="ts">
import { SignaturePad } from '@ark-ui/vue/signature-pad'
import { RotateCcwIcon } from 'lucide-vue-next'
import styles from 'styles/signature-pad.module.css'
</script>

<template>
  <SignaturePad.Root :class="styles.Root" invalid>
    <SignaturePad.Label :class="styles.Label">Sign below</SignaturePad.Label>
    <SignaturePad.Control :class="styles.Control">
      <SignaturePad.Segment :class="styles.Segment" />
      <SignaturePad.ClearTrigger :class="styles.ClearTrigger">
        <RotateCcwIcon />
      </SignaturePad.ClearTrigger>
      <SignaturePad.Guide :class="styles.Guide" />
    </SignaturePad.Control>
  </SignaturePad.Root>
</template>
