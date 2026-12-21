<script lang="ts">
  import { Toolbar } from '@ark-ui/svelte/toolbar'
  import { BoldIcon, ItalicIcon, LinkIcon, UnderlineIcon } from 'lucide-svelte'
  import styles from 'styles/toolbar.module.css'

  const formats = [
    { value: 'bold', label: 'Bold', icon: BoldIcon },
    { value: 'italic', label: 'Italic', icon: ItalicIcon },
    { value: 'underline', label: 'Underline', icon: UnderlineIcon },
  ]

  let active = $state<string[]>(['bold'])

  function toggle(value: string) {
    active = active.includes(value) ? active.filter((v) => v !== value) : [...active, value]
  }
</script>

<div class={styles.Editor}>
  <Toolbar.Root class={styles.Root} aria-label="Formatting">
    {#each formats as format (format.value)}
      <Toolbar.Item
        value={format.value}
        class={styles.Item}
        aria-label={format.label}
        aria-pressed={active.includes(format.value)}
        onclick={() => toggle(format.value)}
      >
        <format.icon />
      </Toolbar.Item>
    {/each}
    <Toolbar.Separator class={styles.Separator} />
    <Toolbar.Item value="link" class={styles.Item}>
      <LinkIcon /> Insert link
    </Toolbar.Item>
  </Toolbar.Root>
  <p class={styles.Preview} data-format={active.join(' ')}>The quarterly report is ready for review.</p>
</div>
