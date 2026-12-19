<script lang="ts">
  import { Presence } from '@ark-ui/svelte/presence'
  import { XIcon } from 'lucide-svelte'
  import button from 'styles/button.module.css'
  import styles from 'styles/presence.module.css'

  let nextId = 1
  let items = $state<number[]>([])
  let dismissed = $state<number[]>([])

  const add = () => {
    items = [...items, nextId++]
  }
  const dismiss = (id: number) => {
    dismissed = [...dismissed, id]
  }
  const remove = (id: number) => {
    items = items.filter((item) => item !== id)
    dismissed = dismissed.filter((item) => item !== id)
  }
</script>

<div class="stack">
  <button class={button.Root} type="button" onclick={add}>Add notification</button>
  <div class={styles.List}>
    {#each items as id (id)}
      <Presence
        present={!dismissed.includes(id)}
        unmountOnExit
        onExitComplete={() => remove(id)}
        class={styles.Notification}
      >
        <span>Notification {id}</span>
        <button type="button" class={styles.Dismiss} aria-label="Dismiss" onclick={() => dismiss(id)}>
          <XIcon />
        </button>
      </Presence>
    {/each}
  </div>
</div>
