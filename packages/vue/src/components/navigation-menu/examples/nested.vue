<script setup lang="ts">
// biome-ignore lint/style/useImportType: intentional
import { NavigationMenu } from '@ark-ui/vue/navigation-menu'
import { ChevronDownIcon, ChevronRightIcon } from 'lucide-vue-next'
import { ref } from 'vue'
import styles from 'styles/navigation-menu-nested.module.css'

const categories = [
  {
    value: 'overlays',
    label: 'Overlays',
    links: [
      { href: '#dialog', title: 'Dialog' },
      { href: '#popover', title: 'Popover' },
      { href: '#tooltip', title: 'Tooltip' },
    ],
  },
  {
    value: 'forms',
    label: 'Forms',
    links: [
      { href: '#checkbox', title: 'Checkbox' },
      { href: '#number-input', title: 'Number Input' },
      { href: '#select', title: 'Select' },
    ],
  },
  {
    value: 'navigation',
    label: 'Navigation',
    links: [
      { href: '#menu', title: 'Menu' },
      { href: '#steps', title: 'Steps' },
      { href: '#tabs', title: 'Tabs' },
    ],
  },
]

const category = ref('overlays')

const onValueChange = (details: NavigationMenu.ValueChangeDetails) => {
  if (details.value === 'components') category.value = 'overlays'
}
</script>

<template>
  <div :class="styles.Frame">
    <NavigationMenu.Root :class="styles.Root" :positioning="{ gutter: 10 }" @value-change="onValueChange">
      <NavigationMenu.List :class="styles.List">
        <NavigationMenu.Item :class="styles.Item" value="components">
          <NavigationMenu.Trigger :class="styles.Trigger">
            Components
            <span :class="styles.TriggerIcon">
              <ChevronDownIcon />
            </span>
          </NavigationMenu.Trigger>
          <NavigationMenu.Content :class="styles.Content">
            <NavigationMenu.Root
              :class="styles.SubRoot"
              orientation="vertical"
              v-model:value="category"
              disable-pointer-leave-close
            >
              <NavigationMenu.List :class="styles.SubList">
                <NavigationMenu.Item v-for="item in categories" :key="item.value" :value="item.value">
                  <NavigationMenu.Trigger :class="styles.SubTrigger">
                    {{ item.label }}
                    <ChevronRightIcon />
                  </NavigationMenu.Trigger>
                  <NavigationMenu.Content :class="styles.SubContent">
                    <NavigationMenu.Link
                      v-for="link in item.links"
                      :key="link.href"
                      :class="styles.SubLink"
                      :href="link.href"
                    >
                      {{ link.title }}
                    </NavigationMenu.Link>
                  </NavigationMenu.Content>
                </NavigationMenu.Item>
              </NavigationMenu.List>
            </NavigationMenu.Root>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item :class="styles.Item" value="docs">
          <NavigationMenu.Link :class="styles.Link" href="#docs">Documentation</NavigationMenu.Link>
        </NavigationMenu.Item>

        <NavigationMenu.Indicator :class="styles.Indicator">
          <NavigationMenu.Arrow :class="styles.Arrow" />
        </NavigationMenu.Indicator>
      </NavigationMenu.List>

      <NavigationMenu.ViewportPositioner :class="styles.ViewportPositioner" align="start">
        <NavigationMenu.Viewport :class="styles.Viewport" />
      </NavigationMenu.ViewportPositioner>
    </NavigationMenu.Root>
  </div>
</template>
