<script setup lang="ts">
// biome-ignore lint/style/useImportType: intentional
import { Combobox, useListCollection } from '@ark-ui/vue/combobox'
import { useFilter } from '@ark-ui/vue/locale'
import { CheckIcon, ChevronsUpDownIcon, MinusIcon } from 'lucide-vue-next'
import { ref } from 'vue'
import styles from 'styles/combobox.module.css'

const labels = [
  { label: 'bug', value: 'bug' },
  { label: 'feature', value: 'feature' },
  { label: 'docs', value: 'docs' },
  { label: 'docs: examples', value: 'docs-examples' },
  { label: 'performance', value: 'performance' },
  { label: 'accessibility', value: 'accessibility' },
  { label: 'security', value: 'security' },
  { label: 'good first issue', value: 'good-first-issue' },
]

const query = ref('')
const { contains } = useFilter({ sensitivity: 'base' })
const { collection, filter } = useListCollection({ initialItems: labels, filter: contains })

const handleInputChange = (details: Combobox.InputValueChangeDetails) => {
  query.value = details.inputValue
  filter(details.inputValue)
}

const labelOf = (value: string) => labels.find((item) => item.value === value)?.label
</script>

<template>
  <Combobox.Root
    :class="styles.Root"
    :collection="collection"
    :close-on-select="false"
    multiple
    @input-value-change="handleInputChange"
  >
    <Combobox.Label :class="styles.Label">Labels</Combobox.Label>
    <Combobox.Context v-slot="combobox">
      <div :class="styles.Tags">
        <span v-if="combobox.value.length === 0" :class="styles.TagPlaceholder">No labels</span>
        <span v-for="value in combobox.value" :key="value" :class="styles.Tag">{{ labelOf(value) }}</span>
      </div>
    </Combobox.Context>
    <Combobox.Control :class="styles.Control">
      <Combobox.Input :class="styles.Input" placeholder="Filter labels" />
      <div :class="styles.Indicators">
        <Combobox.Trigger :class="styles.Trigger">
          <ChevronsUpDownIcon />
        </Combobox.Trigger>
      </div>
    </Combobox.Control>
    <Teleport to="body">
      <Combobox.Positioner :class="styles.Positioner">
        <Combobox.Content :class="styles.Content">
          <Combobox.Empty>
            <div :class="styles.Empty">No labels match</div>
          </Combobox.Empty>
          <Combobox.List :class="styles.List">
            <Combobox.SelectAll :class="styles.SelectAll">
              <span :class="styles.SelectAllCheck">
                <CheckIcon :class="styles.CheckMark" />
                <MinusIcon :class="styles.MixedMark" />
              </span>
              {{ query ? 'All matching labels' : 'All labels' }}
            </Combobox.SelectAll>
            <Combobox.Item v-for="item in collection.items" :key="item.value" :class="styles.Item" :item="item">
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
