<script setup lang="ts">
import { Toast, Toaster, createToaster } from '@ark-ui/vue/toast'

const toaster = createToaster({ placement: 'bottom', duration: Infinity })
</script>

<template>
  <button @click="toaster.create({ title: 'Custom root' })">Show toast</button>
  <Toaster :toaster="toaster" v-slot="toast">
    <Toast.Root #render="{ props }">
      <article v-bind="props" data-testid="toast-host">
        <Toast.GhostBefore />
        <Toast.Title>{{ toast.title }}</Toast.Title>
        <Toast.GhostAfter />
      </article>
    </Toast.Root>
  </Toaster>
</template>
