<script setup lang="ts">
import { Select, useListCollection } from '@ark-ui/vue/select'
import { ref } from 'vue'

const query = ref('')
const { collection, filter } = useListCollection({
  initialItems: ['React', 'Solid', 'Vue', 'Svelte'],
  filter: (text, query) => text.toLowerCase().includes(query.toLowerCase()),
})

const search = (event: Event) => {
  query.value = (event.target as HTMLInputElement).value
  filter(query.value)
}
</script>

<template>
  <Select.Root :collection="collection" popup-type="dialog">
    <Select.Label>Framework</Select.Label>
    <Select.Control>
      <Select.Trigger>
        <Select.ValueText placeholder="Pick" />
      </Select.Trigger>
    </Select.Control>
    <Select.Positioner>
      <Select.Content>
        <Select.Input aria-label="Search" :value="query" @input="search" />
        <Select.List>
          <Select.Item v-for="item in collection.items" :key="item" :item="item">
            <Select.ItemText>{{ item }}</Select.ItemText>
          </Select.Item>
        </Select.List>
        <Select.Empty>No results</Select.Empty>
      </Select.Content>
    </Select.Positioner>
  </Select.Root>
</template>
