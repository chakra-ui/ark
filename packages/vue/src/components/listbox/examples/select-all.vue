<script setup lang="ts">
import { Listbox, createListCollection } from '@ark-ui/vue/listbox'
import { CheckIcon, MinusIcon } from 'lucide-vue-next'
import styles from 'styles/listbox.module.css'

const columns = createListCollection({
  items: [
    { label: 'Name', value: 'name' },
    { label: 'Email', value: 'email' },
    { label: 'Role', value: 'role' },
    { label: 'Team', value: 'team' },
    { label: 'Last active', value: 'last-active' },
    { label: 'Joined', value: 'joined' },
  ],
})
</script>

<template>
  <Listbox.Root
    :class="styles.Root"
    :collection="columns"
    :default-value="['name', 'email', 'role']"
    selection-mode="multiple"
  >
    <Listbox.Label :class="styles.Label">Visible columns</Listbox.Label>
    <Listbox.Content :class="styles.Content">
      <Listbox.List :class="styles.List">
        <Listbox.SelectAll :class="styles.SelectAll">
          <span :class="styles.SelectAllCheck">
            <CheckIcon :class="styles.CheckMark" />
            <MinusIcon :class="styles.MixedMark" />
          </span>
          All columns
          <Listbox.Context v-slot="listbox">
            <span :class="styles.SelectAllCount">{{ listbox.value.length }} of {{ columns.size }}</span>
          </Listbox.Context>
        </Listbox.SelectAll>
        <Listbox.Item v-for="item in columns.items" :key="item.value" :class="styles.Item" :item="item">
          <Listbox.ItemText :class="styles.ItemText">{{ item.label }}</Listbox.ItemText>
          <Listbox.ItemIndicator :class="styles.ItemIndicator">
            <CheckIcon />
          </Listbox.ItemIndicator>
        </Listbox.Item>
      </Listbox.List>
    </Listbox.Content>
  </Listbox.Root>
</template>
