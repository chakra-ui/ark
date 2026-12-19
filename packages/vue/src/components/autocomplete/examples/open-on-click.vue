<script setup lang="ts">
// biome-ignore lint/style/useImportType: intentional
import { Autocomplete, useListCollection } from '@ark-ui/vue/autocomplete'
import { useFilter } from '@ark-ui/vue/locale'
import styles from 'styles/autocomplete.module.css'

const { contains } = useFilter({ sensitivity: 'base' })

const { collection, filter } = useListCollection({
  initialItems: ['Design', 'Engineering', 'Finance', 'Marketing', 'Operations', 'Sales', 'Support'],
  filter: contains,
})

const handleValueChange = (details: Autocomplete.ValueChangeDetails) => {
  filter(details.value)
}
</script>

<template>
  <Autocomplete.Root :class="styles.Root" :collection="collection" open-on-click @value-change="handleValueChange">
    <Autocomplete.Label :class="styles.Label">Team</Autocomplete.Label>
    <Autocomplete.Control :class="styles.Control">
      <Autocomplete.Input :class="styles.Input" placeholder="Click to see all teams" />
    </Autocomplete.Control>
    <Teleport to="body">
      <Autocomplete.Positioner :class="styles.Positioner">
        <Autocomplete.Content :class="styles.Content">
          <Autocomplete.Empty :class="styles.Empty">No teams found</Autocomplete.Empty>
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
