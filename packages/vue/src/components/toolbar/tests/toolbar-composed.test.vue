<script setup lang="ts">
import { Menu } from '@ark-ui/vue/menu'
import { Toolbar } from '@ark-ui/vue/toolbar'
</script>

<template>
  <Toolbar.Root aria-label="Formatting">
    <Menu.Root :ids="{ trigger: 'insert-trigger' }">
      <Toolbar.Item value="insert">
        <template #render="ctx">
          <Menu.Trigger v-bind="ctx.props">Insert</Menu.Trigger>
        </template>
      </Toolbar.Item>
    </Menu.Root>
  </Toolbar.Root>
</template>
