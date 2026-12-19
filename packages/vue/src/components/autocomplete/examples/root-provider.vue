<script setup lang="ts">
import { Autocomplete, useAutocomplete, useListCollection } from '@ark-ui/vue/autocomplete'
import { useFilter } from '@ark-ui/vue/locale'
import button from 'styles/button.module.css'
import styles from 'styles/autocomplete.module.css'

const { contains } = useFilter({ sensitivity: 'base' })

const { collection, filter } = useListCollection({
  initialItems: ['Designer', 'Developer', 'Engineer', 'Manager', 'Product Owner', 'Researcher'],
  filter: contains,
})

const autocomplete = useAutocomplete(() => ({
  collection: collection.value,
  onValueChange(details) {
    filter(details.value)
  },
}))
</script>

<template>
  <div class="stack">
    <div class="hstack">
      <button type="button" :class="button.Root" @click="autocomplete.focus()">Focus</button>
      <button type="button" :class="button.Root" @click="autocomplete.clearValue()">Clear</button>
    </div>
    <Autocomplete.RootProvider :class="styles.Root" :value="autocomplete">
      <Autocomplete.Label :class="styles.Label">Job title</Autocomplete.Label>
      <Autocomplete.Control :class="styles.Control">
        <Autocomplete.Input :class="styles.Input" placeholder="e.g. Designer" />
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
    </Autocomplete.RootProvider>
  </div>
</template>
