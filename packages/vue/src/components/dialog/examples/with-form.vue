<script setup lang="ts">
import { Dialog } from '@ark-ui/vue/dialog'
import { Field } from '@ark-ui/vue/field'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/dialog.module.css'
import field from 'styles/field.module.css'

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

const open = ref(false)
const invited = ref<string[]>([])
const invalid = ref(false)

const handleOpenChange = (details: { open: boolean }) => {
  open.value = details.open
  invalid.value = false
}

const handleSubmit = (event: Event) => {
  const email = new FormData(event.currentTarget as HTMLFormElement).get('email')?.toString().trim() ?? ''
  if (!isEmail(email)) {
    invalid.value = true
    return
  }
  invited.value = [...invited.value, email]
  open.value = false
}
</script>

<template>
  <div class="stack">
    <output>Invited: {{ invited.length ? invited.join(', ') : 'nobody yet' }}</output>
    <Dialog.Root :open="open" @open-change="handleOpenChange">
      <Dialog.Trigger :class="button.Root">Invite teammate</Dialog.Trigger>
      <Teleport to="body">
        <Dialog.Backdrop :class="styles.Backdrop" />
        <Dialog.Positioner :class="styles.Positioner">
          <Dialog.Content :class="styles.Content">
            <form novalidate @submit.prevent="handleSubmit">
              <Dialog.Title :class="styles.Title">Invite a teammate</Dialog.Title>
              <Dialog.Description :class="styles.Description">
                They'll get an email with a link to join the workspace.
              </Dialog.Description>
              <div :class="styles.Body">
                <Field.Root :class="field.Root" :invalid="invalid">
                  <Field.Label :class="field.Label">Email</Field.Label>
                  <Field.Input
                    :class="field.Input"
                    name="email"
                    type="email"
                    placeholder="name@company.com"
                    @input="invalid = false"
                  />
                  <Field.ErrorText :class="field.ErrorText">Enter a valid email address.</Field.ErrorText>
                </Field.Root>
              </div>
              <div :class="styles.Actions">
                <Dialog.CloseTrigger :class="button.Root">Cancel</Dialog.CloseTrigger>
                <button type="submit" :class="button.Root" data-variant="solid">Send invite</button>
              </div>
            </form>
          </Dialog.Content>
        </Dialog.Positioner>
      </Teleport>
    </Dialog.Root>
  </div>
</template>
