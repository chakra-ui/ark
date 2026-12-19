<script setup lang="ts">
import { Field } from '@ark-ui/vue/field'
import { z } from 'zod'
import styles from 'styles/field.module.css'

const passwordSchema = z
  .string()
  .min(8, 'At least 8 characters')
  .regex(/[A-Z]/, 'One uppercase letter')
  .regex(/[0-9]/, 'One number')

const validate = ({ value }: { value: string }) =>
  passwordSchema.safeParse(value).error?.issues.map((issue) => issue.message)
</script>

<template>
  <Field.Root :class="styles.Root" required validation-mode="onChange" :validate="validate">
    <Field.Label :class="styles.Label">Password</Field.Label>
    <Field.Input :class="styles.Input" type="password" />
    <Field.Context v-slot="field">
      <Field.ErrorText :class="styles.ErrorText">
        <div v-for="error in field.errors" :key="error">{{ error }}</div>
      </Field.ErrorText>
    </Field.Context>
  </Field.Root>
</template>
