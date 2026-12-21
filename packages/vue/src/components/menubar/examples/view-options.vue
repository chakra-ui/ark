<script setup lang="ts">
import { Menu } from '@ark-ui/vue/menu'
import { Menubar } from '@ark-ui/vue/menubar'
import { CheckIcon } from 'lucide-vue-next'
import { ref } from 'vue'
import menu from 'styles/menu.module.css'
import styles from 'styles/menubar.module.css'

const zoomLevels = ['75', '100', '125']

const ruler = ref(true)
const wrap = ref(true)
const zoom = ref('100')
</script>

<template>
  <div :class="styles.Editor">
    <Menubar.Root :class="styles.Root">
      <Menu.Root>
        <Menu.Trigger :class="styles.Trigger">File</Menu.Trigger>
        <Teleport to="body">
          <Menu.Positioner :class="menu.Positioner">
            <Menu.Content :class="menu.Content">
              <Menu.List :class="menu.List">
                <Menu.Item :class="menu.Item" value="new">
                  New
                  <span :class="styles.Shortcut">⌘N</span>
                </Menu.Item>
                <Menu.Item :class="menu.Item" value="save">
                  Save
                  <span :class="styles.Shortcut">⌘S</span>
                </Menu.Item>
              </Menu.List>
            </Menu.Content>
          </Menu.Positioner>
        </Teleport>
      </Menu.Root>

      <Menu.Root>
        <Menu.Trigger :class="styles.Trigger">View</Menu.Trigger>
        <Teleport to="body">
          <Menu.Positioner :class="menu.Positioner">
            <Menu.Content :class="menu.Content">
              <Menu.List :class="menu.List">
                <Menu.CheckboxItem
                  v-model:checked="ruler"
                  :class="[menu.CheckboxItem, styles.OptionItem]"
                  value="ruler"
                >
                  <Menu.ItemIndicator :class="menu.ItemIndicator">
                    <CheckIcon />
                  </Menu.ItemIndicator>
                  <Menu.ItemText :class="menu.ItemText">Show ruler</Menu.ItemText>
                  <span :class="styles.Shortcut">⌘⇧R</span>
                </Menu.CheckboxItem>
                <Menu.CheckboxItem v-model:checked="wrap" :class="[menu.CheckboxItem, styles.OptionItem]" value="wrap">
                  <Menu.ItemIndicator :class="menu.ItemIndicator">
                    <CheckIcon />
                  </Menu.ItemIndicator>
                  <Menu.ItemText :class="menu.ItemText">Word wrap</Menu.ItemText>
                  <span :class="styles.Shortcut">⌥Z</span>
                </Menu.CheckboxItem>
                <Menu.Separator :class="menu.Separator" />
                <Menu.RadioItemGroup v-model="zoom" :class="menu.ItemGroup">
                  <Menu.ItemGroupLabel :class="menu.ItemGroupLabel">Zoom</Menu.ItemGroupLabel>
                  <Menu.RadioItem
                    v-for="level in zoomLevels"
                    :key="level"
                    :class="[menu.RadioItem, styles.OptionItem]"
                    :value="level"
                  >
                    <Menu.ItemIndicator :class="menu.ItemIndicator">
                      <CheckIcon />
                    </Menu.ItemIndicator>
                    <Menu.ItemText :class="menu.ItemText">{{ level }}%</Menu.ItemText>
                  </Menu.RadioItem>
                </Menu.RadioItemGroup>
              </Menu.List>
            </Menu.Content>
          </Menu.Positioner>
        </Teleport>
      </Menu.Root>
    </Menubar.Root>

    <div :class="styles.Document">
      <div v-if="ruler" :class="styles.Ruler" />
      <p :class="styles.Page" :data-nowrap="wrap ? undefined : ''" :data-zoom="zoom">
        The launch checklist covers pricing, docs, the changelog, and the support rota for the first week after release.
      </p>
    </div>
  </div>
</template>
