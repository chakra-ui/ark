<script setup lang="ts">
// biome-ignore lint/style/useImportType: intentional
import { Autocomplete, useListCollection } from '@ark-ui/vue/autocomplete'
import { useFilter } from '@ark-ui/vue/locale'
import { computed, ref } from 'vue'
import styles from 'styles/autocomplete.module.css'

const LIMIT = 5

const cities = [
  'Austin',
  'Boston',
  'Charlotte',
  'Chicago',
  'Columbus',
  'Dallas',
  'Denver',
  'Fort Worth',
  'Houston',
  'Indianapolis',
  'Jacksonville',
  'Los Angeles',
  'New York',
  'Philadelphia',
  'Phoenix',
  'San Antonio',
  'San Diego',
  'San Francisco',
  'San Jose',
  'Seattle',
]

const value = ref('')
const { contains } = useFilter({ sensitivity: 'base' })

const { collection, filter } = useListCollection({
  initialItems: cities,
  limit: LIMIT,
  filter: contains,
})

const hidden = computed(() => {
  const matches = cities.filter((city) => contains(city, value.value)).length
  return matches - collection.value.size
})

const handleValueChange = (details: Autocomplete.ValueChangeDetails) => {
  value.value = details.value
  filter(details.value)
}
</script>

<template>
  <Autocomplete.Root
    :class="styles.Root"
    :collection="collection"
    :model-value="value"
    @value-change="handleValueChange"
  >
    <Autocomplete.Label :class="styles.Label">City</Autocomplete.Label>
    <Autocomplete.Control :class="styles.Control">
      <Autocomplete.Input :class="styles.Input" placeholder="e.g. San" />
    </Autocomplete.Control>
    <Teleport to="body">
      <Autocomplete.Positioner :class="styles.Positioner">
        <Autocomplete.Content :class="styles.Content">
          <Autocomplete.Empty :class="styles.Empty">No cities found</Autocomplete.Empty>
          <Autocomplete.List :class="styles.List">
            <Autocomplete.Item v-for="item in collection.items" :key="item" :item="item" :class="styles.Item">
              <Autocomplete.ItemText :class="styles.ItemText">{{ item }}</Autocomplete.ItemText>
            </Autocomplete.Item>
          </Autocomplete.List>
          <Autocomplete.Status :class="styles.Status">
            <template v-if="hidden > 0">
              {{ hidden }} more {{ hidden === 1 ? 'city' : 'cities' }}. Keep typing to narrow it down.
            </template>
          </Autocomplete.Status>
        </Autocomplete.Content>
      </Autocomplete.Positioner>
    </Teleport>
  </Autocomplete.Root>
</template>
