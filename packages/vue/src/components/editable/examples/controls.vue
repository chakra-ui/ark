<script setup lang="ts">
import { Editable, type EditableInteractOutsideDetails } from '@ark-ui/vue/editable'
import { CheckIcon, PencilIcon, XIcon } from 'lucide-vue-next'
import { ref } from 'vue'
import styles from 'styles/editable.module.css'

const value = ref('Click edit to start')
const controlRef = ref<HTMLElement | null>(null)

const keepEditing = (details: EditableInteractOutsideDetails) => {
  if (details.target instanceof Node && controlRef.value?.contains(details.target)) {
    details.preventDefault()
  }
}
</script>

<template>
  <Editable.Root
    :get-value-text="() => value"
    @commit="(details) => (value = details.text)"
    @interact-outside="keepEditing"
  >
    <div :class="styles.Root">
      <span :class="styles.Label">Title</span>
      <div :class="styles.Area">
        <Editable.Input :class="styles.Input" aria-label="Title" />
        <Editable.Preview :class="styles.Preview">{{ value }}</Editable.Preview>
      </div>
      <Editable.Context v-slot="{ editing, edit, commit, cancel }">
        <div ref="controlRef" :class="styles.Control">
          <template v-if="editing">
            <button type="button" :class="styles.SubmitTrigger" aria-label="Save" @click="commit()">
              <CheckIcon />
            </button>
            <button type="button" :class="styles.CancelTrigger" aria-label="Cancel" @click="cancel()">
              <XIcon />
            </button>
          </template>
          <button v-else type="button" :class="styles.EditTrigger" aria-label="Edit" @click="edit()">
            <PencilIcon />
          </button>
        </div>
      </Editable.Context>
    </div>
  </Editable.Root>
</template>
