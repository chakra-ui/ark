<script setup lang="ts">
// biome-ignore lint/style/useImportType: intentional
import { Combobox, useListCollection } from '@ark-ui/vue/combobox'
import { useFilter } from '@ark-ui/vue/locale'
import { CheckIcon, XIcon } from 'lucide-vue-next'
import styles from 'styles/combobox.module.css'

const CHIP_LIMIT = 3

interface Framework {
  label: string
  value: string
}

const frameworks: Framework[] = [
  { label: 'Angular', value: 'angular' },
  { label: 'Astro', value: 'astro' },
  { label: 'Ember', value: 'ember' },
  { label: 'Next.js', value: 'next' },
  { label: 'Nuxt', value: 'nuxt' },
  { label: 'Qwik', value: 'qwik' },
  { label: 'React', value: 'react' },
  { label: 'Remix', value: 'remix' },
  { label: 'Solid', value: 'solid' },
  { label: 'Svelte', value: 'svelte' },
  { label: 'Vue', value: 'vue' },
]

const { contains } = useFilter({ sensitivity: 'base' })

const { collection, filter } = useListCollection({
  initialItems: frameworks,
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
    multiple
    :default-value="['react', 'solid', 'svelte', 'vue']"
    @input-value-change="handleInputChange"
  >
    <Combobox.Label :class="styles.Label">Frameworks</Combobox.Label>
    <Combobox.Control :class="styles.ChipControl">
      <Combobox.ChipGroup :class="styles.ChipGroup">
        <Combobox.Context v-slot="combobox">
          <Combobox.Chip
            v-for="item in (combobox.selectedItems as Framework[]).slice(0, CHIP_LIMIT)"
            :key="item.value"
            :item="item"
            :class="styles.Chip"
          >
            {{ item.label }}
            <Combobox.ChipRemoveTrigger :class="styles.ChipRemoveTrigger">
              <XIcon />
            </Combobox.ChipRemoveTrigger>
          </Combobox.Chip>
          <span v-if="combobox.selectedItems.length > CHIP_LIMIT" :class="styles.ChipOverflow">
            +{{ combobox.selectedItems.length - CHIP_LIMIT }} more
          </span>
        </Combobox.Context>
      </Combobox.ChipGroup>
      <Combobox.Input
        :class="styles.ChipInput"
        placeholder="Add a framework"
        aria-description="Press Backspace to select the last chip, then Backspace again to remove it"
      />
    </Combobox.Control>
    <Teleport to="body">
      <Combobox.Positioner :class="styles.Positioner">
        <Combobox.Content :class="styles.Content">
          <Combobox.Empty :class="styles.Empty">No frameworks found</Combobox.Empty>
          <Combobox.List :class="styles.List">
            <Combobox.Item v-for="item in collection.items" :key="item.value" :item="item" :class="styles.Item">
              <Combobox.ItemText :class="styles.ItemText">{{ item.label }}</Combobox.ItemText>
              <Combobox.ItemIndicator :class="styles.ItemIndicator">
                <CheckIcon />
              </Combobox.ItemIndicator>
            </Combobox.Item>
          </Combobox.List>
        </Combobox.Content>
      </Combobox.Positioner>
    </Teleport>
  </Combobox.Root>
</template>
