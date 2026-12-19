<script setup lang="ts">
import { useAsyncList } from '@ark-ui/vue/collection'
// biome-ignore lint/style/useImportType: intentional
import { Combobox, createListCollection } from '@ark-ui/vue/combobox'
import { CheckIcon, LoaderIcon, XIcon } from 'lucide-vue-next'
import { computed } from 'vue'
import styles from 'styles/combobox.module.css'

interface User {
  id: string
  name: string
  email: string
}

const users: User[] = [
  { id: 'ada', name: 'Ada Lovelace', email: 'ada@example.com' },
  { id: 'alan', name: 'Alan Turing', email: 'alan@example.com' },
  { id: 'barbara', name: 'Barbara Liskov', email: 'barbara@example.com' },
  { id: 'dennis', name: 'Dennis Ritchie', email: 'dennis@example.com' },
  { id: 'donald', name: 'Donald Knuth', email: 'donald@example.com' },
  { id: 'edsger', name: 'Edsger Dijkstra', email: 'edsger@example.com' },
  { id: 'grace', name: 'Grace Hopper', email: 'grace@example.com' },
  { id: 'katherine', name: 'Katherine Johnson', email: 'katherine@example.com' },
  { id: 'linus', name: 'Linus Torvalds', email: 'linus@example.com' },
  { id: 'margaret', name: 'Margaret Hamilton', email: 'margaret@example.com' },
]

const list = useAsyncList<User>({
  async load({ filter, signal }) {
    if (!filter) return { items: [] }
    await new Promise((resolve) => setTimeout(resolve, 400))
    if (signal?.aborted) return { items: [] }
    const query = filter.toLowerCase()
    return { items: users.filter((user) => user.name.toLowerCase().includes(query)) }
  },
})

const collection = computed(() =>
  createListCollection({
    items: list.value.items,
    itemToString: (item) => item.name,
    itemToValue: (item) => item.id,
  }),
)

const status = computed(() => {
  if (list.value.isLoading) return 'Searching...'
  if (list.value.items.length > 0) return null
  return list.value.filter ? 'No people found' : 'Type a name to search'
})

const handleInputChange = (details: Combobox.InputValueChangeDetails) => {
  if (details.reason !== 'input-change') return
  list.value.setFilter(details.inputValue)
}
</script>

<template>
  <Combobox.Root :class="styles.Root" :collection="collection" multiple @input-value-change="handleInputChange">
    <Combobox.Label :class="styles.Label">Reviewers</Combobox.Label>
    <Combobox.Control :class="styles.ChipControl">
      <Combobox.ChipGroup :class="styles.ChipGroup">
        <Combobox.Context v-slot="combobox">
          <Combobox.Chip
            v-for="user in combobox.selectedItems as User[]"
            :key="user.id"
            :item="user"
            :class="styles.Chip"
          >
            {{ user.name }}
            <Combobox.ChipRemoveTrigger :class="styles.ChipRemoveTrigger">
              <XIcon />
            </Combobox.ChipRemoveTrigger>
          </Combobox.Chip>
        </Combobox.Context>
      </Combobox.ChipGroup>
      <Combobox.Input :class="styles.ChipInput" placeholder="Search people" />
    </Combobox.Control>
    <Teleport to="body">
      <Combobox.Positioner :class="styles.Positioner">
        <Combobox.Content :class="styles.Content">
          <Combobox.Status>
            <div v-if="status" :class="styles.Status">
              <LoaderIcon v-if="list.isLoading" :class="styles.Spinner" />
              <span>{{ status }}</span>
            </div>
          </Combobox.Status>
          <Combobox.List :class="styles.List">
            <Combobox.Item v-for="user in collection.items" :key="user.id" :item="user" :class="styles.Item">
              <Combobox.ItemText :class="styles.ItemText">
                <span :class="styles.ItemTitle">{{ user.name }}</span>
                <span :class="styles.ItemSubtitle">{{ user.email }}</span>
              </Combobox.ItemText>
              <Combobox.ItemIndicator :class="styles.ItemIndicator">
                <CheckIcon />
              </Combobox.ItemIndicator>
            </Combobox.Item>
          </Combobox.List>
        </Combobox.Content>
      </Combobox.Positioner>
    </Teleport>
  </Combobox.Root>
</template>
