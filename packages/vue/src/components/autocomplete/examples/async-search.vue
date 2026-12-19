<script setup lang="ts">
// biome-ignore lint/style/useImportType: intentional
import { Autocomplete, createListCollection } from '@ark-ui/vue/autocomplete'
import { useAsyncList } from '@ark-ui/vue/collection'
import { LoaderIcon } from 'lucide-vue-next'
import { computed } from 'vue'
import styles from 'styles/autocomplete.module.css'

interface Package {
  name: string
  description: string
}

const packages: Package[] = [
  { name: 'react', description: 'Library for building user interfaces' },
  { name: 'react-dom', description: 'React package for working with the DOM' },
  { name: 'react-router', description: 'Declarative routing for React' },
  { name: 'redux', description: 'Predictable state container' },
  { name: 'solid-js', description: 'Fine-grained reactive UI library' },
  { name: 'svelte', description: 'Cybernetically enhanced web apps' },
  { name: 'vite', description: 'Next generation frontend tooling' },
  { name: 'vitest', description: 'Vite-native testing framework' },
  { name: 'vue', description: 'Progressive JavaScript framework' },
  { name: 'vue-router', description: 'Official router for Vue' },
  { name: 'zod', description: 'TypeScript-first schema validation' },
]

const list = useAsyncList<Package>({
  async load({ filter, signal }) {
    if (!filter) return { items: [] }
    await new Promise((resolve) => setTimeout(resolve, 400))
    if (signal?.aborted) return { items: [] }
    const query = filter.toLowerCase()
    return { items: packages.filter((pkg) => pkg.name.includes(query)) }
  },
})

const collection = computed(() =>
  createListCollection({
    items: list.value.items,
    itemToString: (item) => item.name,
    itemToValue: (item) => item.name,
  }),
)

const status = computed(() => {
  if (list.value.isLoading) return 'Searching...'
  if (list.value.error) return list.value.error.message
  if (list.value.items.length > 0) return null
  return list.value.filter ? 'No packages found' : 'Start typing to search packages'
})

const handleValueChange = (details: Autocomplete.ValueChangeDetails) => {
  if (details.reason !== 'input-change') return
  list.value.setFilter(details.value)
}
</script>

<template>
  <Autocomplete.Root
    :class="styles.Root"
    :collection="collection"
    :loading="list.isLoading"
    open-on-change
    @value-change="handleValueChange"
  >
    <Autocomplete.Label :class="styles.Label">Package</Autocomplete.Label>
    <Autocomplete.Control :class="styles.Control">
      <Autocomplete.Input :class="styles.Input" placeholder="e.g. react" />
    </Autocomplete.Control>
    <Teleport to="body">
      <Autocomplete.Positioner :class="styles.Positioner">
        <Autocomplete.Content :class="styles.Content">
          <Autocomplete.Status>
            <div v-if="status" :class="styles.Status">
              <LoaderIcon v-if="list.isLoading" :class="styles.Spinner" />
              <span>{{ status }}</span>
            </div>
          </Autocomplete.Status>
          <Autocomplete.List :class="styles.List">
            <Autocomplete.Item v-for="pkg in collection.items" :key="pkg.name" :item="pkg" :class="styles.Item">
              <Autocomplete.ItemText :class="styles.ItemText">
                <span :class="styles.ItemTitle">{{ pkg.name }}</span>
                <span :class="styles.ItemSubtitle">{{ pkg.description }}</span>
              </Autocomplete.ItemText>
            </Autocomplete.Item>
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete.Positioner>
    </Teleport>
  </Autocomplete.Root>
</template>
