<script setup lang="ts">
// biome-ignore lint/style/useImportType: intentional
import { Autocomplete, useListCollection } from '@ark-ui/vue/autocomplete'
import { useFilter } from '@ark-ui/vue/locale'
import styles from 'styles/autocomplete.module.css'

const resources = [
  { label: 'GitHub', href: 'https://github.com', value: 'github' },
  { label: 'MDN Web Docs', href: 'https://developer.mozilla.org', value: 'mdn' },
  { label: 'npm', href: 'https://www.npmjs.com', value: 'npm' },
  { label: 'React', href: 'https://react.dev', value: 'react' },
  { label: 'Stack Overflow', href: 'https://stackoverflow.com', value: 'stackoverflow' },
  { label: 'TypeScript', href: 'https://www.typescriptlang.org', value: 'typescript' },
]

const { contains } = useFilter({ sensitivity: 'base' })

const { collection, filter } = useListCollection({
  initialItems: resources,
  filter: contains,
})

const handleValueChange = (details: Autocomplete.ValueChangeDetails) => {
  filter(details.value)
}
</script>

<template>
  <Autocomplete.Root :class="styles.Root" :collection="collection" @value-change="handleValueChange">
    <Autocomplete.Label :class="styles.Label">Developer resources</Autocomplete.Label>
    <Autocomplete.Control :class="styles.Control">
      <Autocomplete.Input :class="styles.Input" placeholder="e.g. GitHub" />
    </Autocomplete.Control>
    <Teleport to="body">
      <Autocomplete.Positioner :class="styles.Positioner">
        <Autocomplete.Content :class="styles.Content">
          <Autocomplete.List :class="styles.List">
            <Autocomplete.Item
              v-for="item in collection.items"
              :key="item.value"
              :item="item"
              :class="styles.Item"
              #render="ctx"
            >
              <a :href="item.href" v-bind="ctx.props">
                <Autocomplete.ItemText :class="styles.ItemText">{{ item.label }}</Autocomplete.ItemText>
              </a>
            </Autocomplete.Item>
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete.Positioner>
    </Teleport>
  </Autocomplete.Root>
</template>
