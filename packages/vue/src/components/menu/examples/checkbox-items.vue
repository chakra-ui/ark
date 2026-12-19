<script setup lang="ts">
import { Menu } from '@ark-ui/vue/menu'
import { CheckIcon, ChevronDownIcon } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import styles from 'styles/menu.module.css'

const columns = [
  { value: 'name', label: 'Name', required: true },
  { value: 'status', label: 'Status' },
  { value: 'owner', label: 'Owner' },
  { value: 'updated', label: 'Last updated' },
  { value: 'size', label: 'Size' },
]

const visible = ref(['name', 'status', 'owner'])

const toggle = (value: string, checked: boolean) => {
  visible.value = checked ? [...visible.value, value] : visible.value.filter((v) => v !== value)
}

const visibleLabels = computed(() =>
  columns
    .filter((c) => visible.value.includes(c.value))
    .map((c) => c.label)
    .join(', '),
)
</script>

<template>
  <div class="stack">
    <output>Columns: {{ visibleLabels }}</output>
    <Menu.Root>
      <Menu.Trigger :class="styles.Trigger">
        Columns
        <Menu.Indicator :class="styles.Indicator">
          <ChevronDownIcon />
        </Menu.Indicator>
      </Menu.Trigger>
      <Menu.Positioner :class="styles.Positioner">
        <Menu.Content :class="styles.Content">
          <Menu.List :class="styles.List">
            <Menu.CheckboxItem
              v-for="column in columns"
              :key="column.value"
              :class="styles.CheckboxItem"
              :value="column.value"
              :checked="visible.includes(column.value)"
              @update:checked="(checked) => toggle(column.value, checked)"
              :disabled="column.required ?? false"
              :close-on-select="false"
            >
              <Menu.ItemIndicator :class="styles.ItemIndicator">
                <CheckIcon />
              </Menu.ItemIndicator>
              <Menu.ItemText :class="styles.ItemText">{{ column.label }}</Menu.ItemText>
            </Menu.CheckboxItem>
          </Menu.List>
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>
  </div>
</template>
