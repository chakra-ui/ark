<script setup lang="ts">
import { Combobox, useListCollection } from '@ark-ui/vue/combobox'

const { collection, filter } = useListCollection({
  initialItems: ['bug', 'docs', 'docs: examples', 'feature'],
  filter: (text, query) => text.includes(query),
})
</script>

<template>
  <Combobox.Root
    :collection="collection"
    :close-on-select="false"
    multiple
    @input-value-change="(details) => filter(details.inputValue)"
  >
    <Combobox.Label>Labels</Combobox.Label>
    <Combobox.Control>
      <Combobox.Input />
    </Combobox.Control>
    <Combobox.Positioner>
      <Combobox.Content>
        <Combobox.List>
          <Combobox.SelectAll>All labels</Combobox.SelectAll>
          <Combobox.Item v-for="item in collection.items" :key="item" :item="item">
            <Combobox.ItemText>{{ item }}</Combobox.ItemText>
          </Combobox.Item>
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Positioner>
    <Combobox.Context v-slot="combobox">
      <output data-testid="value">{{ combobox.value.join(',') }}</output>
    </Combobox.Context>
  </Combobox.Root>
</template>
