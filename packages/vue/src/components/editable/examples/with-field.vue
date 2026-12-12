<script setup lang="ts">
import { Editable } from '@ark-ui/vue/editable'
import { Field } from '@ark-ui/vue/field'
import { ref } from 'vue'
import field from 'styles/field.module.css'
import styles from 'styles/editable.module.css'

const value = ref('')
</script>

<template>
  <Field.Root :class="field.Root">
    <Field.Label :class="field.Label">Bio</Field.Label>
    <Editable.Root :get-value-text="() => value" @commit="(details) => (value = details.text)">
      <div :class="styles.Area">
        <Editable.Input :class="styles.Input" placeholder="Enter your bio" />
        <Editable.Preview :class="styles.Preview">{{ value || 'Enter your bio' }}</Editable.Preview>
      </div>
    </Editable.Root>
    <Field.HelperText :class="field.HelperText">Click to edit your bio</Field.HelperText>
    <Field.ErrorText :class="field.ErrorText">Bio is required</Field.ErrorText>
  </Field.Root>
</template>
