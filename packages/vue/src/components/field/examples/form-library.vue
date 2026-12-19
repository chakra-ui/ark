<script setup lang="ts">
import { Field } from '@ark-ui/vue/field'
import { useForm } from '@tanstack/vue-form'
import button from 'styles/button.module.css'
import styles from 'styles/field.module.css'

const form = useForm({
  defaultValues: { username: '' },
  onSubmit: ({ value }) => window.alert(JSON.stringify(value)),
})

const validateUsername = ({ value }: { value: string }) =>
  value.trim().length < 3 ? 'Use at least 3 characters' : undefined
</script>

<template>
  <form class="stack" novalidate @submit.prevent="form.handleSubmit()">
    <form.Field name="username" :validators="{ onBlur: validateUsername }">
      <template #default="{ field }">
        <Field.Root
          :class="styles.Root"
          required
          :invalid="!field.state.meta.isValid"
          :dirty="field.state.meta.isDirty"
          :touched="field.state.meta.isTouched"
        >
          <Field.Label :class="styles.Label">Username</Field.Label>
          <Field.Input
            :class="styles.Input"
            :name="field.name"
            :model-value="field.state.value"
            @update:model-value="field.handleChange"
            @blur="field.handleBlur"
          />
          <Field.HelperText :class="styles.HelperText">Validated by TanStack Form on blur</Field.HelperText>
          <Field.ErrorText :class="styles.ErrorText">{{ field.state.meta.errors.join(', ') }}</Field.ErrorText>
        </Field.Root>
      </template>
    </form.Field>
    <button type="submit" :class="button.Root">Submit</button>
  </form>
</template>
