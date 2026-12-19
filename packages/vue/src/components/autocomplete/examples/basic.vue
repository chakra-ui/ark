<script setup lang="ts">
// biome-ignore lint/style/useImportType: intentional
import { Autocomplete, useListCollection } from '@ark-ui/vue/autocomplete'
import { useFilter } from '@ark-ui/vue/locale'
import { ChevronDownIcon, XIcon } from 'lucide-vue-next'
import styles from 'styles/autocomplete.module.css'

const { contains } = useFilter({ sensitivity: 'base' })

const { collection, filter } = useListCollection({
  initialItems: ['Apple', 'Banana', 'Blueberry', 'Cherry', 'Grape', 'Mango', 'Orange', 'Pineapple', 'Strawberry'],
  filter: contains,
})

const handleValueChange = (details: Autocomplete.ValueChangeDetails) => {
  filter(details.value)
}
</script>

<template>
  <Autocomplete.Root :class="styles.Root" :collection="collection" @value-change="handleValueChange">
    <Autocomplete.Label :class="styles.Label">Fruit</Autocomplete.Label>
    <Autocomplete.Control :class="styles.Control">
      <Autocomplete.Input :class="styles.Input" placeholder="e.g. Apple" />
      <div :class="styles.Indicators">
        <Autocomplete.ClearTrigger :class="styles.ClearTrigger">
          <XIcon />
        </Autocomplete.ClearTrigger>
        <Autocomplete.Trigger :class="styles.Trigger">
          <ChevronDownIcon />
        </Autocomplete.Trigger>
      </div>
    </Autocomplete.Control>
    <Teleport to="body">
      <Autocomplete.Positioner :class="styles.Positioner">
        <Autocomplete.Content :class="styles.Content">
          <Autocomplete.Empty :class="styles.Empty">No fruits found</Autocomplete.Empty>
          <Autocomplete.List :class="styles.List">
            <Autocomplete.Item v-for="item in collection.items" :key="item" :item="item" :class="styles.Item">
              <Autocomplete.ItemText :class="styles.ItemText">{{ item }}</Autocomplete.ItemText>
            </Autocomplete.Item>
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete.Positioner>
    </Teleport>
  </Autocomplete.Root>
</template>
