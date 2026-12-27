<script setup lang="ts">
import { Popover } from '@ark-ui/vue/popover'
import { ToggleGroup } from '@ark-ui/vue/toggle-group'
import { Toolbar } from '@ark-ui/vue/toolbar'
</script>

<template>
  <Toolbar.Root aria-label="Formatting">
    <ToggleGroup.Root multiple>
      <ToggleGroup.Item value="bold">Bold</ToggleGroup.Item>
      <ToggleGroup.Item value="italic">Italic</ToggleGroup.Item>
    </ToggleGroup.Root>
    <ToggleGroup.Root :roving-focus="false">
      <Toolbar.Item value="align-left">
        <template #render="ctx">
          <ToggleGroup.Item v-bind="ctx.props" value="left">Left</ToggleGroup.Item>
        </template>
      </Toolbar.Item>
    </ToggleGroup.Root>
    <Popover.Root>
      <Toolbar.Item value="more">
        <template #render="ctx">
          <Popover.Trigger v-bind="ctx.props">More</Popover.Trigger>
        </template>
      </Toolbar.Item>
      <Popover.Positioner>
        <Popover.Content>
          <ToggleGroup.Root>
            <ToggleGroup.Item value="red">Red</ToggleGroup.Item>
            <ToggleGroup.Item value="blue">Blue</ToggleGroup.Item>
          </ToggleGroup.Root>
        </Popover.Content>
      </Popover.Positioner>
    </Popover.Root>
  </Toolbar.Root>
</template>
