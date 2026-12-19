<script setup lang="ts">
// biome-ignore lint/style/useImportType: intentional
import { Autocomplete, useListCollection } from '@ark-ui/vue/autocomplete'
import { useFilter } from '@ark-ui/vue/locale'
import styles from 'styles/autocomplete.module.css'

const { contains } = useFilter({ sensitivity: 'base' })

const { collection, filter } = useListCollection({
  initialItems: ['Extra Small', 'Small', 'Medium', 'Large', 'Extra Large'],
  filter: contains,
})

const handleValueChange = (details: Autocomplete.ValueChangeDetails) => {
  filter(details.value)
}
</script>

<template>
  <Autocomplete.Root :class="styles.Root" :collection="collection" @value-change="handleValueChange">
    <Autocomplete.Label :class="styles.Label">Size</Autocomplete.Label>
    <Autocomplete.Control :class="styles.Control">
      <Autocomplete.Input :class="styles.Input" placeholder="e.g. Medium" />
    </Autocomplete.Control>
    <Autocomplete.Context v-slot="autocomplete">
      <output :class="styles.Output">
        {{ autocomplete.open ? `${autocomplete.collection.size} suggestions` : 'Closed' }} · Highlighted:
        {{ autocomplete.highlightedValue ?? 'none' }}
      </output>
    </Autocomplete.Context>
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
</template>
