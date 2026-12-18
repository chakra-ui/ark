<script setup lang="ts">
import { Toast, Toaster, createToaster } from '@ark-ui/vue/toast'
import { defineComponent, h } from 'vue'

const toaster = createToaster({ placement: 'bottom', duration: Infinity })

const Card = defineComponent({
  setup:
    (_, { slots }) =>
    () =>
      h('section', { 'data-testid': 'toast-host' }, slots.default?.()),
})
</script>

<template>
  <button @click="toaster.create({ title: 'Custom root' })">Show toast</button>
  <Toaster :toaster="toaster" v-slot="toast">
    <Toast.Root as-child>
      <Card>
        <Toast.GhostBefore />
        <Toast.Title>{{ toast.title }}</Toast.Title>
        <Toast.GhostAfter />
      </Card>
    </Toast.Root>
  </Toaster>
</template>
