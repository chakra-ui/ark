<script setup lang="ts">
// biome-ignore lint/style/useImportType: intentional
import { Autocomplete, useListCollection } from '@ark-ui/vue/autocomplete'
import { Field } from '@ark-ui/vue/field'
import { useFilter } from '@ark-ui/vue/locale'
import { ref } from 'vue'
import field from 'styles/field.module.css'
import styles from 'styles/autocomplete.module.css'

const value = ref('')
const { contains } = useFilter({ sensitivity: 'base' })

const { collection, filter } = useListCollection({
  initialItems: ['Accounting', 'Design', 'Engineering', 'Legal', 'Marketing', 'Sales'],
  filter: contains,
})

const handleValueChange = (details: Autocomplete.ValueChangeDetails) => {
  value.value = details.value
  filter(details.value)
}
</script>

<template>
  <Field.Root :class="field.Root" required :invalid="value.trim() === ''">
    <Autocomplete.Root
      :class="styles.Root"
      :collection="collection"
      :model-value="value"
      @value-change="handleValueChange"
    >
      <Autocomplete.Label :class="styles.Label">Department</Autocomplete.Label>
      <Autocomplete.Control :class="styles.Control">
        <Autocomplete.Input :class="styles.Input" placeholder="e.g. Design" />
      </Autocomplete.Control>
      <Autocomplete.Positioner :class="styles.Positioner">
        <Autocomplete.Content :class="styles.Content">
          <Autocomplete.List :class="styles.List">
            <Autocomplete.Item v-for="item in collection.items" :key="item" :item="item" :class="styles.Item">
              <Autocomplete.ItemText :class="styles.ItemText">{{ item }}</Autocomplete.ItemText>
            </Autocomplete.Item>
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete.Positioner>
    </Autocomplete.Root>
    <Field.HelperText :class="field.HelperText">Pick a department or type your own</Field.HelperText>
    <Field.ErrorText :class="field.ErrorText">Department is required</Field.ErrorText>
  </Field.Root>
</template>
