<script setup lang="ts">
import { Command, createListCollection } from '@ark-ui/vue/command'
import { HighlightFuzzy } from '@ark-ui/vue/highlight'
import { FileIcon, SearchIcon } from 'lucide-vue-next'
import { ref } from 'vue'
import styles from 'styles/command.module.css'

const files = [
  'src/components/button.tsx',
  'src/components/date-range-picker.tsx',
  'src/hooks/use-debounce.ts',
  'src/hooks/use-media-query.ts',
  'src/pages/settings/billing.tsx',
  'src/pages/settings/profile.tsx',
  'src/lib/format-currency.ts',
]

const collection = createListCollection({ items: files.map((path) => ({ value: path, label: path })) })

const opened = ref<string | null>(null)
</script>

<template>
  <div class="stack">
    <output>Opened: {{ opened ?? 'nothing yet' }}</output>
    <Command.Root :class="styles.Root" :collection="collection" @select="(details) => (opened = details.itemValue)">
      <Command.Label :class="styles.Label">Go to file</Command.Label>
      <Command.Control :class="styles.Control">
        <SearchIcon />
        <Command.Input :class="styles.Input" placeholder="Search files, like btn or setbil..." />
      </Command.Control>
      <Command.Context v-slot="command">
        <Command.List :class="styles.List">
          <Command.Item v-for="item in command.collection.items" :key="item.value" :item="item" :class="styles.Item">
            <span :class="styles.ItemStart">
              <FileIcon />
              <Command.ItemText :class="styles.ItemText">
                <HighlightFuzzy :text="item.label" :query="command.inputValue" />
              </Command.ItemText>
            </span>
          </Command.Item>
        </Command.List>
      </Command.Context>
      <Command.Empty :class="styles.Empty">No files found</Command.Empty>
    </Command.Root>
  </div>
</template>
