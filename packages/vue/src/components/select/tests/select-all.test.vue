<script setup lang="ts">
import { Select, createListCollection } from '@ark-ui/vue/select'

const props = withDefaults(defineProps<{ multiple?: boolean }>(), { multiple: true })
const items = ['React', 'Solid', 'Vue', 'Svelte']
const collection = createListCollection({ items })
</script>

<template>
  <Select.Root :collection="collection" :multiple="props.multiple" :close-on-select="false">
    <Select.Label>Framework</Select.Label>
    <Select.Control>
      <Select.Trigger>
        <Select.ValueText placeholder="Pick" />
      </Select.Trigger>
    </Select.Control>
    <Select.Positioner>
      <Select.Content>
        <Select.List>
          <Select.SelectAll>All frameworks</Select.SelectAll>
          <Select.Item v-for="item in items" :key="item" :item="item">
            <Select.ItemText>{{ item }}</Select.ItemText>
          </Select.Item>
        </Select.List>
      </Select.Content>
    </Select.Positioner>
  </Select.Root>
</template>
