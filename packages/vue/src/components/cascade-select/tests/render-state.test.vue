<script setup lang="ts">
import { CascadeSelect, createCascadeCollection } from '@ark-ui/vue/cascade-select'

const collection = createCascadeCollection({
  rootNode: { value: 'root', label: 'Root', children: [{ value: 'apple', label: 'Apple' }] },
})
</script>

<template>
  <CascadeSelect.Root :collection="collection">
    <CascadeSelect.Trigger>
      <template #render="ctx">
        <button type="button" v-bind="ctx.props">{{ ctx.state.open ? 'Open' : 'Closed' }}</button>
      </template>
    </CascadeSelect.Trigger>
    <CascadeSelect.Positioner>
      <CascadeSelect.Content>
        <CascadeSelect.List :item="collection.rootNode" :index-path="[]" :value="[]">
          <CascadeSelect.Item :item="collection.rootNode.children[0]" :index-path="[0]" :value="['apple']">
            <template #render="ctx">
              <div v-bind="ctx.props">{{ ctx.state.selected ? 'Apple (selected)' : 'Apple' }}</div>
            </template>
          </CascadeSelect.Item>
        </CascadeSelect.List>
      </CascadeSelect.Content>
    </CascadeSelect.Positioner>
  </CascadeSelect.Root>
</template>
