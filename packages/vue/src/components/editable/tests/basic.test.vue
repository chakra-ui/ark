<script setup lang="ts">
import { Editable, type EditableInteractOutsideDetails, type EditableRootProps } from '@ark-ui/vue/editable'
import { ref } from 'vue'

const props = defineProps<
  Omit<EditableRootProps, 'getValueText'> & {
    initialValue?: string
    onCommit?: (details: { value: string; text: string; reason?: string }) => void
  }
>()

const value = ref(props.initialValue ?? '')
const controlRef = ref<HTMLElement | null>(null)

const keepEditing = (details: EditableInteractOutsideDetails) => {
  if (details.target instanceof Node && controlRef.value?.contains(details.target)) details.preventDefault()
}
</script>

<template>
  <Editable.Root
    :activation-mode="activationMode"
    :get-value-text="() => value"
    @commit="
      (details) => {
        value = details.text
        onCommit?.(details)
      }
    "
    @interact-outside="keepEditing"
  >
    <Editable.Input aria-label="Label" placeholder="Placeholder" />
    <Editable.Preview>{{ value || 'Placeholder' }}</Editable.Preview>
    <Editable.Context v-slot="{ editing, edit, commit, cancel }">
      <div ref="controlRef">
        <template v-if="editing">
          <button type="button" @click="commit()">Save</button>
          <button type="button" @click="cancel()">Cancel</button>
        </template>
        <button v-else type="button" @click="edit()">Edit</button>
      </div>
    </Editable.Context>
  </Editable.Root>
</template>
