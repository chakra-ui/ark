<script setup lang="ts">
// biome-ignore lint/style/useImportType: intentional
import { Autocomplete, useListCollection } from '@ark-ui/vue/autocomplete'
import { useFilter } from '@ark-ui/vue/locale'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/autocomplete.module.css'

const submitted = ref<string | null>(null)
const { contains } = useFilter({ sensitivity: 'base' })

const { collection, filter } = useListCollection({
  initialItems: ['accessibility', 'animation', 'composition', 'forms', 'styling', 'testing', 'theming'],
  filter: contains,
})

const handleValueChange = (details: Autocomplete.ValueChangeDetails) => {
  filter(details.value)
}

const handleSubmit = (event: Event) => {
  const form = event.currentTarget as HTMLFormElement
  submitted.value = String(new FormData(form).get('q') ?? '')
}
</script>

<template>
  <div class="stack">
    <form :class="styles.Form" @submit.prevent="handleSubmit">
      <Autocomplete.Root
        :class="styles.Root"
        :collection="collection"
        name="q"
        submit-on-select
        @value-change="handleValueChange"
      >
        <Autocomplete.Label :class="styles.Label">Search guides</Autocomplete.Label>
        <Autocomplete.Control :class="styles.Control">
          <Autocomplete.Input :class="styles.Input" type="search" placeholder="e.g. forms" />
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
      <button type="submit" :class="button.Root">Search</button>
    </form>
    <output :class="styles.Output">Searched for: {{ submitted ?? 'nothing yet' }}</output>
  </div>
</template>
