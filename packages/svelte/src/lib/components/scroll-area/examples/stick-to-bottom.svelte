<script lang="ts">
  import { ScrollArea, useStickToBottom } from '@ark-ui/svelte/scroll-area'
  import button from 'styles/button.module.css'
  import styles from 'styles/scroll-area.module.css'

  let messages = $state(Array.from({ length: 12 }, (_, index) => index + 1))
  let streaming = $state(true)
  const stickToBottom = useStickToBottom()

  $effect(() => {
    if (!streaming) return
    const timer = setInterval(() => {
      messages = [...messages, messages.length + 1]
    }, 800)
    return () => clearInterval(timer)
  })
</script>

<div class="stack">
  <button type="button" class={button.Root} onclick={() => (streaming = !streaming)}>
    {streaming ? 'Pause' : 'Stream'}
  </button>
  <ScrollArea.Root class="{styles.Root} {styles.Chat}">
    <ScrollArea.Viewport class={styles.Viewport} {@attach stickToBottom().viewportRef}>
      <ScrollArea.Content class={styles.Content} {@attach stickToBottom().contentRef}>
        {#each messages as message (message)}
          <p class={styles.Message}>Message {message}</p>
        {/each}
      </ScrollArea.Content>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar class={styles.Scrollbar}>
      <ScrollArea.Thumb class={styles.Thumb} />
    </ScrollArea.Scrollbar>
    {#if stickToBottom().unseen}
      <button
        type="button"
        class={styles.JumpToLatest}
        onclick={() => stickToBottom().scrollToBottom({ behavior: 'smooth' })}
      >
        Jump to latest
      </button>
    {/if}
  </ScrollArea.Root>
</div>
