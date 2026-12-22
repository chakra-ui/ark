<script setup lang="ts">
import { useFilter } from '@ark-ui/vue/locale'
import { Select, useListCollection } from '@ark-ui/vue/select'
import { ChevronsUpDownIcon, SearchIcon } from 'lucide-vue-next'
import { ref } from 'vue'
import styles from 'styles/select.module.css'

const timezones = [
  { label: 'Honolulu (GMT−10)', value: 'Pacific/Honolulu' },
  { label: 'Los Angeles (GMT−8)', value: 'America/Los_Angeles' },
  { label: 'Chicago (GMT−6)', value: 'America/Chicago' },
  { label: 'New York (GMT−5)', value: 'America/New_York' },
  { label: 'São Paulo (GMT−3)', value: 'America/Sao_Paulo' },
  { label: 'London (GMT+0)', value: 'Europe/London' },
  { label: 'Lagos (GMT+1)', value: 'Africa/Lagos' },
  { label: 'Berlin (GMT+1)', value: 'Europe/Berlin' },
  { label: 'Nairobi (GMT+3)', value: 'Africa/Nairobi' },
  { label: 'Dubai (GMT+4)', value: 'Asia/Dubai' },
  { label: 'Kolkata (GMT+5:30)', value: 'Asia/Kolkata' },
  { label: 'Singapore (GMT+8)', value: 'Asia/Singapore' },
  { label: 'Tokyo (GMT+9)', value: 'Asia/Tokyo' },
  { label: 'Sydney (GMT+10)', value: 'Australia/Sydney' },
]

const query = ref('')
const { contains } = useFilter({ sensitivity: 'base' })
const { collection, filter } = useListCollection({ initialItems: timezones, filter: contains })

const search = (value: string) => {
  query.value = value
  filter(value)
}
</script>

<template>
  <Select.Root
    :class="styles.Root"
    :collection="collection"
    :default-value="['Europe/London']"
    popup-type="dialog"
    @open-change="(details) => !details.open && search('')"
  >
    <Select.Label :class="styles.Label">Timezone</Select.Label>
    <Select.Control :class="styles.Control">
      <Select.Trigger :class="styles.Trigger">
        <Select.ValueText :class="styles.ValueText" placeholder="Select a timezone" />
        <Select.Indicator :class="styles.Indicator">
          <ChevronsUpDownIcon />
        </Select.Indicator>
      </Select.Trigger>
    </Select.Control>
    <Teleport to="body">
      <Select.Positioner :class="styles.Positioner">
        <Select.Content :class="styles.Content">
          <div :class="styles.Filter">
            <SearchIcon />
            <Select.Input
              :class="styles.FilterInput"
              placeholder="Search cities"
              :value="query"
              @input="(event: Event) => search((event.target as HTMLInputElement).value)"
            />
          </div>
          <Select.List :class="styles.List">
            <Select.Item v-for="item in collection.items" :key="item.value" :class="styles.Item" :item="item">
              <Select.ItemText :class="styles.ItemText">{{ item.label }}</Select.ItemText>
              <Select.ItemIndicator :class="styles.ItemIndicator">✓</Select.ItemIndicator>
            </Select.Item>
          </Select.List>
          <Select.Empty :class="styles.Empty">No cities match “{{ query }}”</Select.Empty>
        </Select.Content>
      </Select.Positioner>
    </Teleport>
    <Select.HiddenSelect />
  </Select.Root>
</template>
