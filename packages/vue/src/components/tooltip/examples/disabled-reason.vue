<script setup lang="ts">
import { Tooltip } from '@ark-ui/vue/tooltip'
import { computed, ref } from 'vue'
import styles from 'styles/tooltip.module.css'

const title = ref('')
const published = ref(false)
const blocked = computed(() => title.value.trim() === '')

const updateTitle = (event: Event) => {
  title.value = (event.target as HTMLInputElement).value
  published.value = false
}

const publish = () => {
  if (!blocked.value) published.value = true
}
</script>

<template>
  <div :class="styles.Publish">
    <input
      :class="styles.TitleInput"
      placeholder="Post title"
      aria-label="Post title"
      :value="title"
      @input="updateTitle"
    />
    <Tooltip.Root :disabled="!blocked">
      <Tooltip.Trigger :class="styles.Trigger" :aria-disabled="blocked" @click="publish">
        {{ published ? 'Published' : 'Publish' }}
      </Tooltip.Trigger>
      <Teleport to="body">
        <Tooltip.Positioner :class="styles.Positioner">
          <Tooltip.Content :class="styles.Content">Add a title before publishing</Tooltip.Content>
        </Tooltip.Positioner>
      </Teleport>
    </Tooltip.Root>
  </div>
</template>
