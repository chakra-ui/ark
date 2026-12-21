<script setup lang="ts">
import { Menu } from '@ark-ui/vue/menu'
import { Toolbar } from '@ark-ui/vue/toolbar'
import { ChevronDownIcon } from 'lucide-vue-next'
import { ref } from 'vue'
import menu from 'styles/menu.module.css'
import styles from 'styles/toolbar.module.css'

const blocks = [
  { value: 'table', label: 'Table' },
  { value: 'image', label: 'Image' },
  { value: 'divider', label: 'Divider' },
]

const inserted = ref<string[]>([])

const insert = (value: string) => {
  inserted.value = [...inserted.value, blocks.find((block) => block.value === value)?.label ?? '']
}
</script>

<template>
  <div :class="styles.Editor">
    <Toolbar.Root :class="styles.Root" aria-label="Document">
      <Toolbar.Context v-slot="toolbar">
        <Menu.Root :ids="{ trigger: toolbar.getItemId('insert') }" @select="(details) => insert(details.value)">
          <Toolbar.Item value="insert">
            <template #render="ctx">
              <Menu.Trigger v-bind="ctx.props" :class="styles.Item">
                Insert
                <ChevronDownIcon />
              </Menu.Trigger>
            </template>
          </Toolbar.Item>
          <Teleport to="body">
            <Menu.Positioner :class="menu.Positioner">
              <Menu.Content :class="menu.Content">
                <Menu.List :class="menu.List">
                  <Menu.Item v-for="block in blocks" :key="block.value" :value="block.value" :class="menu.Item">
                    {{ block.label }}
                  </Menu.Item>
                </Menu.List>
              </Menu.Content>
            </Menu.Positioner>
          </Teleport>
        </Menu.Root>
      </Toolbar.Context>
    </Toolbar.Root>
    <p :class="styles.Preview">{{ inserted.length ? `Inserted: ${inserted.join(', ')}` : 'Nothing inserted yet' }}</p>
  </div>
</template>
