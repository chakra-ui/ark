<script setup lang="ts">
import { Menu } from '@ark-ui/vue/menu'
import button from 'styles/button.module.css'
import styles from 'styles/menu.module.css'

const menus = [
  { value: 'file', label: 'File', items: ['New file', 'Open…', 'Save', 'Save as…'] },
  { value: 'edit', label: 'Edit', items: ['Undo', 'Redo', 'Cut', 'Copy', 'Paste'] },
  { value: 'view', label: 'View', items: ['Zoom in', 'Zoom out', 'Toggle full screen'] },
]
</script>

<template>
  <Menu.Root :positioning="{ placement: 'bottom-start' }">
    <div :class="button.Group">
      <Menu.Trigger v-for="menu in menus" :key="menu.value" :value="menu.value" :class="button.Root">
        {{ menu.label }}
      </Menu.Trigger>
    </div>
    <Teleport to="body">
      <Menu.Positioner :class="styles.AnimatedPositioner">
        <Menu.Viewport :class="styles.Viewport">
          <Menu.Content v-for="menu in menus" :key="menu.value" :value="menu.value" :class="styles.ViewportContent">
            <Menu.List :class="styles.List">
              <Menu.Item v-for="item in menu.items" :key="item" :value="`${menu.value}:${item}`" :class="styles.Item">
                {{ item }}
              </Menu.Item>
            </Menu.List>
          </Menu.Content>
        </Menu.Viewport>
      </Menu.Positioner>
    </Teleport>
  </Menu.Root>
</template>
