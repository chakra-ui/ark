<script setup lang="ts">
// biome-ignore lint/style/useImportType: intentional
import { Combobox, useListCollection } from '@ark-ui/vue/combobox'
import { useFilter } from '@ark-ui/vue/locale'
import { CheckIcon, ChevronsUpDownIcon, SearchIcon } from 'lucide-vue-next'
import styles from 'styles/combobox.module.css'

const countries = [
  { label: 'Canada', value: 'ca' },
  { label: 'France', value: 'fr' },
  { label: 'Germany', value: 'de' },
  { label: 'Ghana', value: 'gh' },
  { label: 'Japan', value: 'jp' },
  { label: 'Kenya', value: 'ke' },
  { label: 'Mexico', value: 'mx' },
  { label: 'Nigeria', value: 'ng' },
  { label: 'Spain', value: 'es' },
  { label: 'United States', value: 'us' },
]

const { contains } = useFilter({ sensitivity: 'base' })

const { collection, filter, reset } = useListCollection({
  initialItems: countries,
  filter: contains,
})

const handleInputChange = (details: Combobox.InputValueChangeDetails) => {
  filter(details.inputValue)
}
</script>

<template>
  <Combobox.Root
    :class="styles.Root"
    :collection="collection"
    popup-type="dialog"
    selection-behavior="clear"
    auto-highlight
    @input-value-change="handleInputChange"
    @open-change="reset()"
  >
    <Combobox.Label :class="styles.Label">Country</Combobox.Label>
    <Combobox.Control>
      <Combobox.Context v-slot="combobox">
        <Combobox.Trigger :class="styles.SelectTrigger" focusable>
          <span :data-placeholder="combobox.hasSelectedItems ? undefined : ''">
            {{ combobox.valueAsString || 'Select a country' }}
          </span>
          <ChevronsUpDownIcon />
        </Combobox.Trigger>
      </Combobox.Context>
    </Combobox.Control>
    <Teleport to="body">
      <Combobox.Positioner :class="styles.Positioner">
        <Combobox.Content :class="styles.Content">
          <div :class="styles.Search">
            <SearchIcon />
            <Combobox.Input :class="styles.SearchInput" placeholder="Search countries" />
          </div>
          <Combobox.List :class="styles.List">
            <Combobox.Item v-for="item in collection.items" :key="item.value" :item="item" :class="styles.Item">
              <Combobox.ItemText :class="styles.ItemText">{{ item.label }}</Combobox.ItemText>
              <Combobox.ItemIndicator :class="styles.ItemIndicator">
                <CheckIcon />
              </Combobox.ItemIndicator>
            </Combobox.Item>
          </Combobox.List>
          <Combobox.Empty :class="styles.Empty">No countries found</Combobox.Empty>
        </Combobox.Content>
      </Combobox.Positioner>
    </Teleport>
  </Combobox.Root>
</template>
