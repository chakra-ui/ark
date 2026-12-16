<script setup lang="ts">
import { Editable } from '@ark-ui/vue/editable'
import { Field } from '@ark-ui/vue/field'
import type { RootProps } from '../../field/field.types.ts'

defineProps<RootProps>()
</script>

<template>
  <Field.Root :disabled="disabled" :invalid="invalid" :readOnly="readOnly" :required="required">
    <Field.Label>Label</Field.Label>
    <Editable.Root activation-mode="dblclick" :get-value-text="() => ''">
      <Editable.Input placeholder="Placeholder" />
      <Editable.Preview>Placeholder</Editable.Preview>
    </Editable.Root>
    <Field.HelperText>Additional Info</Field.HelperText>
    <Field.ErrorText>Error Info</Field.ErrorText>
  </Field.Root>
</template>
