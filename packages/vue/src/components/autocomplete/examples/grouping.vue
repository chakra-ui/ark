<script setup lang="ts">
// biome-ignore lint/style/useImportType: intentional
import { Autocomplete, useListCollection } from '@ark-ui/vue/autocomplete'
import { useFilter } from '@ark-ui/vue/locale'
import styles from 'styles/autocomplete.module.css'

const produce = [
  { label: 'Apple', value: 'apple', type: 'Fruits' },
  { label: 'Banana', value: 'banana', type: 'Fruits' },
  { label: 'Orange', value: 'orange', type: 'Fruits' },
  { label: 'Carrot', value: 'carrot', type: 'Vegetables' },
  { label: 'Lettuce', value: 'lettuce', type: 'Vegetables' },
  { label: 'Spinach', value: 'spinach', type: 'Vegetables' },
  { label: 'Basil', value: 'basil', type: 'Herbs' },
  { label: 'Mint', value: 'mint', type: 'Herbs' },
]

const { contains } = useFilter({ sensitivity: 'base' })

const { collection, filter } = useListCollection({
  initialItems: produce,
  filter: contains,
  groupBy: (item) => item.type,
})

const handleValueChange = (details: Autocomplete.ValueChangeDetails) => {
  filter(details.value)
}
</script>

<template>
  <Autocomplete.Root :class="styles.Root" :collection="collection" @value-change="handleValueChange">
    <Autocomplete.Label :class="styles.Label">Produce</Autocomplete.Label>
    <Autocomplete.Control :class="styles.Control">
      <Autocomplete.Input :class="styles.Input" placeholder="e.g. Basil" />
    </Autocomplete.Control>
    <Teleport to="body">
      <Autocomplete.Positioner :class="styles.Positioner">
        <Autocomplete.Content :class="styles.Content">
          <Autocomplete.Empty :class="styles.Empty">No produce found</Autocomplete.Empty>
          <Autocomplete.List :class="styles.List">
            <template v-for="([type, group], index) in collection.group()" :key="type">
              <Autocomplete.Separator v-if="index > 0" :class="styles.Separator" />
              <Autocomplete.ItemGroup :class="styles.ItemGroup">
                <Autocomplete.ItemGroupLabel :class="styles.ItemGroupLabel">{{ type }}</Autocomplete.ItemGroupLabel>
                <Autocomplete.Item v-for="item in group" :key="item.value" :item="item" :class="styles.Item">
                  <Autocomplete.ItemText :class="styles.ItemText">{{ item.label }}</Autocomplete.ItemText>
                </Autocomplete.Item>
              </Autocomplete.ItemGroup>
            </template>
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete.Positioner>
    </Teleport>
  </Autocomplete.Root>
</template>
