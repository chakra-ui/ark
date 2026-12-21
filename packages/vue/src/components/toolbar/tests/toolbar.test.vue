<script setup lang="ts">
import { Toolbar, type ToolbarRootBaseProps } from '@ark-ui/vue/toolbar'
import { useForwardProps } from '@ark-ui/vue'

const props = withDefaults(defineProps<ToolbarRootBaseProps>(), {
  disabled: undefined,
  loopFocus: undefined,
})
const localProps = useForwardProps(props)
</script>

<template>
  <Toolbar.Root v-bind="localProps" aria-label="Formatting">
    <Toolbar.Group value="style" aria-label="Text style">
      <Toolbar.Item value="bold">Bold</Toolbar.Item>
      <Toolbar.Item value="italic" disabled>Italic</Toolbar.Item>
    </Toolbar.Group>
    <Toolbar.Separator />
    <Toolbar.Input value="size" aria-label="Font size" />
    <Toolbar.Link value="help" href="#help">Help</Toolbar.Link>
  </Toolbar.Root>
</template>
