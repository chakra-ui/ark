<script setup lang="ts">
import { Field } from '@ark-ui/vue/field'
import styles from 'styles/field.module.css'

const takenUsernames = ['admin', 'ark', 'zag']

const checkUsername = ({ value }: { value: string }) =>
  new Promise<string | undefined>((resolve) => {
    setTimeout(() => resolve(takenUsernames.includes(value.toLowerCase()) ? 'Username is taken' : undefined), 500)
  })
</script>

<template>
  <Field.Root :class="styles.Root" required validation-mode="onChange" :validate="checkUsername">
    <Field.Label :class="styles.Label">Username</Field.Label>
    <Field.Input :class="styles.Input" placeholder="Try admin" />
    <Field.Context v-slot="field">
      <Field.HelperText v-if="field.validating" :class="styles.HelperText">Checking availability...</Field.HelperText>
      <Field.ErrorText v-else :class="styles.ErrorText">{{ field.errors[0] }}</Field.ErrorText>
    </Field.Context>
  </Field.Root>
</template>
