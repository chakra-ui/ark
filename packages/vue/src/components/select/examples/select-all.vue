<script setup lang="ts">
import { Select, createListCollection } from '@ark-ui/vue/select'
import { CheckIcon, ChevronsUpDownIcon, MinusIcon } from 'lucide-vue-next'
import styles from 'styles/select.module.css'

const regions = createListCollection({
  items: [
    { label: 'US East (Virginia)', value: 'us-east-1' },
    { label: 'US West (Oregon)', value: 'us-west-2' },
    { label: 'Europe (Frankfurt)', value: 'eu-central-1' },
    { label: 'Europe (Ireland)', value: 'eu-west-1' },
    { label: 'Asia Pacific (Tokyo)', value: 'ap-northeast-1' },
    { label: 'South America (São Paulo)', value: 'sa-east-1' },
  ],
})
</script>

<template>
  <Select.Root
    :class="styles.Root"
    :collection="regions"
    :default-value="['us-east-1']"
    :close-on-select="false"
    multiple
  >
    <Select.Label :class="styles.Label">Deploy to</Select.Label>
    <Select.Control :class="styles.Control">
      <Select.Trigger :class="styles.Trigger">
        <Select.Context v-slot="select">
          <span :class="styles.ValueText">
            {{
              select.value.length === regions.size
                ? 'All regions'
                : `${select.value.length} region${select.value.length === 1 ? '' : 's'}`
            }}
          </span>
        </Select.Context>
        <Select.Indicator :class="styles.Indicator">
          <ChevronsUpDownIcon />
        </Select.Indicator>
      </Select.Trigger>
    </Select.Control>
    <Teleport to="body">
      <Select.Positioner :class="styles.Positioner">
        <Select.Content :class="styles.Content">
          <Select.List :class="styles.List">
            <Select.SelectAll :class="styles.SelectAll">
              <span :class="styles.SelectAllCheck">
                <CheckIcon :class="styles.CheckMark" />
                <MinusIcon :class="styles.MixedMark" />
              </span>
              All regions
              <Select.Context v-slot="select">
                <span :class="styles.SelectAllCount">{{ select.value.length }} of {{ regions.size }}</span>
              </Select.Context>
            </Select.SelectAll>
            <Select.Item v-for="item in regions.items" :key="item.value" :class="styles.Item" :item="item">
              <Select.ItemText :class="styles.ItemText">{{ item.label }}</Select.ItemText>
              <Select.ItemIndicator :class="styles.ItemIndicator">✓</Select.ItemIndicator>
            </Select.Item>
          </Select.List>
        </Select.Content>
      </Select.Positioner>
    </Teleport>
    <Select.HiddenSelect />
  </Select.Root>
</template>
