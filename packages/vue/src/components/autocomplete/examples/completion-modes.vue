<script setup lang="ts">
// biome-ignore lint/style/useImportType: intentional
import { Autocomplete, createListCollection } from '@ark-ui/vue/autocomplete'
import { useFilter } from '@ark-ui/vue/locale'
import { computed, ref } from 'vue'
import styles from 'styles/autocomplete.module.css'

const modes: Autocomplete.Mode[] = ['list', 'both', 'inline', 'none']

const states = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware']

const mode = ref<Autocomplete.Mode>('both')
const value = ref('')
const { contains } = useFilter({ sensitivity: 'base' })

const collection = computed(() => {
  const filtered = mode.value === 'list' || mode.value === 'both'
  return createListCollection({
    items: filtered ? states.filter((state) => contains(state, value.value)) : states,
  })
})
</script>

<template>
  <div class="stack">
    <fieldset class="hstack">
      <legend :class="styles.Label">Mode</legend>
      <label v-for="item in modes" :key="item" class="hstack">
        <input v-model="mode" type="radio" name="mode" :value="item" />
        {{ item }}
      </label>
    </fieldset>
    <Autocomplete.Root v-model="value" :class="styles.Root" :collection="collection" :mode="mode">
      <Autocomplete.Label :class="styles.Label">State</Autocomplete.Label>
      <Autocomplete.Control :class="styles.Control">
        <Autocomplete.Input :class="styles.Input" placeholder="Type a, then use the arrow keys" />
      </Autocomplete.Control>
      <Teleport to="body">
        <Autocomplete.Positioner :class="styles.Positioner">
          <Autocomplete.Content :class="styles.Content">
            <Autocomplete.List :class="styles.List">
              <Autocomplete.Item v-for="item in collection.items" :key="item" :item="item" :class="styles.Item">
                <Autocomplete.ItemText :class="styles.ItemText">{{ item }}</Autocomplete.ItemText>
              </Autocomplete.Item>
            </Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete.Positioner>
      </Teleport>
    </Autocomplete.Root>
  </div>
</template>
