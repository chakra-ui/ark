<script setup lang="ts">
import { createSessionStorage, useStorage } from '@ark-ui/vue/storage'
import button from 'styles/button.module.css'
import field from 'styles/field.module.css'
import styles from 'styles/storage.module.css'

const draftStorage = createSessionStorage({ key: 'ark-demo:reply-draft', defaultValue: '' })

const { value: draft, set, remove } = useStorage({ storage: draftStorage })
</script>

<template>
  <div :class="styles.Draft">
    <label :class="field.Label" for="reply-draft">Reply</label>
    <textarea
      id="reply-draft"
      :class="field.Textarea"
      :rows="4"
      placeholder="Write a reply…"
      :value="draft"
      @input="set(($event.target as HTMLTextAreaElement).value)"
    />
    <div :class="styles.Actions">
      <span>{{ draft ? 'Draft saved for this tab' : 'Type, then reload: the draft stays' }}</span>
      <button :class="button.Root" :disabled="!draft" @click="remove()">Discard draft</button>
    </div>
  </div>
</template>
