<script setup lang="ts">
import { Listbox, createListCollection } from '@ark-ui/vue/listbox'

const collection = createListCollection({ items: ['Name', 'Email', 'Role'] })
</script>

<template>
  <Listbox.Root :collection="collection" selection-mode="multiple" :default-value="['Email']">
    <Listbox.Label>Columns</Listbox.Label>
    <Listbox.Content>
      <Listbox.List>
        <Listbox.SelectAll>All columns</Listbox.SelectAll>
        <Listbox.Item v-for="item in collection.items" :key="item" :item="item">
          <Listbox.ItemText>{{ item }}</Listbox.ItemText>
        </Listbox.Item>
      </Listbox.List>
    </Listbox.Content>
  </Listbox.Root>
</template>
