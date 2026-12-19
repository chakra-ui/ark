<script setup lang="ts">
import { Field } from '@ark-ui/vue/field'
import { Fieldset } from '@ark-ui/vue/fieldset'

withDefaults(defineProps<{ fieldDisabled?: boolean }>(), { fieldDisabled: undefined })
</script>

<template>
  <Fieldset.Root disabled>
    <Field.Root :disabled="fieldDisabled">
      <Field.Label>Label</Field.Label>
      <Field.Input />
      <Field.HelperText>Some additional Info</Field.HelperText>
    </Field.Root>
  </Fieldset.Root>
</template>
