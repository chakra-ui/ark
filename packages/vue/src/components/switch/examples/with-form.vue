<script setup lang="ts">
import { Fieldset } from '@ark-ui/vue/fieldset'
import { Switch } from '@ark-ui/vue/switch'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import fieldset from 'styles/fieldset.module.css'
import styles from 'styles/switch.module.css'

const channels = [
  { value: 'email', label: 'Email', defaultChecked: true },
  { value: 'push', label: 'Push notifications', defaultChecked: true },
  { value: 'sms', label: 'Text messages', defaultChecked: false },
]

const saved = ref<string | null>(null)

const handleSubmit = (event: Event) => {
  const selected = new FormData(event.currentTarget as HTMLFormElement).getAll('channel')
  saved.value = selected.length ? selected.join(', ') : 'nothing'
}
</script>

<template>
  <form class="stack" @submit.prevent="handleSubmit" @reset="saved = null">
    <Fieldset.Root :class="fieldset.Root">
      <Fieldset.Legend :class="fieldset.Legend">Notify me by</Fieldset.Legend>
      <Switch.Root
        v-for="channel in channels"
        :key="channel.value"
        :class="styles.Root"
        name="channel"
        :value="channel.value"
        :default-checked="channel.defaultChecked"
      >
        <Switch.Control :class="styles.Control">
          <Switch.Thumb :class="styles.Thumb" />
        </Switch.Control>
        <Switch.Label :class="styles.Label">{{ channel.label }}</Switch.Label>
        <Switch.HiddenInput />
      </Switch.Root>
    </Fieldset.Root>
    <div class="hstack">
      <button :class="button.Root" type="submit">Save</button>
      <button :class="button.Root" type="reset">Reset</button>
    </div>
    <output v-if="saved">Saved: {{ saved }}</output>
  </form>
</template>
