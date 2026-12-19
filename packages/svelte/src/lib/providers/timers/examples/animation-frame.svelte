<script lang="ts">
  import { useAnimationFrame } from '@ark-ui/svelte/timers'
  import button from 'styles/button.module.css'
  import styles from 'styles/timers.module.css'

  let items = $state(Array.from({ length: 5 }, (_, index) => index + 1))
  let list = $state<HTMLUListElement | null>(null)
  const frame = useAnimationFrame()

  const addItem = () => {
    items = [...items, items.length + 1]
    frame.request(() => {
      if (list) list.scrollTop = list.scrollHeight
    })
  }
</script>

<div class="stack">
  <ul bind:this={list} class={styles.List}>
    {#each items as item (item)}
      <li class={styles.Item}>Item {item}</li>
    {/each}
  </ul>
  <button type="button" class={button.Root} onclick={addItem}>Add item</button>
</div>
