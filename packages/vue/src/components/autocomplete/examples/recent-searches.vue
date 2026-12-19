<script setup lang="ts">
import { Autocomplete, createListCollection } from '@ark-ui/vue/autocomplete'
import { useFilter } from '@ark-ui/vue/locale'
import { HistoryIcon, SearchIcon } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import styles from 'styles/autocomplete.module.css'

const recent = ['react hooks', 'tailwind grid', 'web components']
const topics = [...recent, 'react server components', 'tailwind colors', 'vue router', 'web vitals']

const value = ref('')
const { contains } = useFilter({ sensitivity: 'base' })

const showRecent = computed(() => value.value.trim() === '')
const collection = computed(() =>
  createListCollection({
    items: showRecent.value ? recent : topics.filter((topic) => contains(topic, value.value)),
  }),
)
</script>

<template>
  <Autocomplete.Root v-model="value" :class="styles.Root" :collection="collection" open-on-click>
    <Autocomplete.Label :class="styles.Label">Search docs</Autocomplete.Label>
    <Autocomplete.Control :class="styles.Control">
      <Autocomplete.Input :class="styles.Input" type="search" placeholder="Search docs" />
    </Autocomplete.Control>
    <Teleport to="body">
      <Autocomplete.Positioner :class="styles.Positioner">
        <Autocomplete.Content :class="styles.Content">
          <Autocomplete.Empty :class="styles.Empty">No topics found</Autocomplete.Empty>
          <Autocomplete.List :class="styles.List">
            <Autocomplete.ItemGroup :class="styles.ItemGroup">
              <Autocomplete.ItemGroupLabel :class="styles.ItemGroupLabel">
                {{ showRecent ? 'Recent searches' : 'Topics' }}
              </Autocomplete.ItemGroupLabel>
              <Autocomplete.Item v-for="item in collection.items" :key="item" :item="item" :class="styles.Item">
                <HistoryIcon v-if="showRecent" />
                <SearchIcon v-else />
                <Autocomplete.ItemText :class="styles.ItemText">{{ item }}</Autocomplete.ItemText>
              </Autocomplete.Item>
            </Autocomplete.ItemGroup>
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete.Positioner>
    </Teleport>
  </Autocomplete.Root>
</template>
