<script lang="ts">
  import { createSessionStorage, useStorage } from '@ark-ui/svelte/storage'
  import button from 'styles/button.module.css'
  import field from 'styles/field.module.css'
  import styles from 'styles/storage.module.css'

  const draftStorage = createSessionStorage({ key: 'ark-demo:reply-draft', defaultValue: '' })

  const draft = useStorage({ storage: draftStorage })
</script>

<div class={styles.Draft}>
  <label class={field.Label} for="reply-draft">Reply</label>
  <textarea
    id="reply-draft"
    class={field.Textarea}
    rows={4}
    placeholder="Write a reply…"
    value={draft.value()}
    oninput={(event) => draft.set(event.currentTarget.value)}></textarea>
  <div class={styles.Actions}>
    <span>{draft.value() ? 'Draft saved for this tab' : 'Type, then reload: the draft stays'}</span>
    <button class={button.Root} disabled={!draft.value()} onclick={() => draft.remove()}>Discard draft</button>
  </div>
</div>
