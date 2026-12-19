<script setup lang="ts">
// biome-ignore lint/style/useImportType: intentional
import { Autocomplete, useListCollection } from '@ark-ui/vue/autocomplete'
import { useFilter } from '@ark-ui/vue/locale'
import { XIcon } from 'lucide-vue-next'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/autocomplete.module.css'

const languages = ['Go', 'JavaScript', 'Kotlin', 'Python', 'Ruby', 'Rust', 'Swift', 'TypeScript']

const value = ref('')
const { contains } = useFilter({ sensitivity: 'base' })

const { collection, filter } = useListCollection({
  initialItems: languages,
  filter: contains,
})

const updateValue = (nextValue: string) => {
  value.value = nextValue
  filter(nextValue)
}

const handleValueChange = (details: Autocomplete.ValueChangeDetails) => {
  updateValue(details.value)
}
</script>

<template>
  <div class="stack">
    <Autocomplete.Root
      :class="styles.Root"
      :collection="collection"
      :model-value="value"
      @value-change="handleValueChange"
    >
      <Autocomplete.Label :class="styles.Label">Language</Autocomplete.Label>
      <Autocomplete.Control :class="styles.Control">
        <Autocomplete.Input :class="styles.Input" placeholder="e.g. Rust" />
        <div :class="styles.Indicators">
          <Autocomplete.ClearTrigger :class="styles.ClearTrigger">
            <XIcon />
          </Autocomplete.ClearTrigger>
        </div>
      </Autocomplete.Control>
      <Teleport to="body">
        <Autocomplete.Positioner :class="styles.Positioner">
          <Autocomplete.Content :class="styles.Content">
            <Autocomplete.List :class="styles.List">
              <Autocomplete.Item v-for="item in collection.items" :key="item" :item="item" :class="styles.Item">
                <Autocomplete.ItemText :class="styles.ItemText">{{ item }}</Autocomplete.ItemText>
              </Autocomplete.Item>
            </Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete.Positioner>
      </Teleport>
    </Autocomplete.Root>
    <output :class="styles.Output">Value: {{ value || 'empty' }}</output>
    <button type="button" :class="button.Root" @click="updateValue('TypeScript')">Set to TypeScript</button>
  </div>
</template>
