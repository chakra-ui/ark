<script lang="ts">
  import { Portal } from '@ark-ui/svelte/portal'
  import { Tooltip } from '@ark-ui/svelte/tooltip'
  import styles from 'styles/tooltip.module.css'

  const files = [
    'invoice-0042.pdf',
    'Q3 board meeting – financial summary and forecast.xlsx',
    'logo.svg',
    'customer-interviews-transcripts-march-2026-final-v2.docx',
  ]

  let openFile = $state<string | null>(null)

  function isTruncated(name: string) {
    const el = document.querySelector<HTMLElement>(`[data-file="${CSS.escape(name)}"]`)
    return !!el && el.scrollWidth > el.clientWidth
  }

  function setOpen(name: string, open: boolean) {
    if (open && isTruncated(name)) openFile = name
    else if (openFile === name) openFile = null
  }
</script>

<ul class={styles.Files}>
  {#each files as name (name)}
    <li>
      <Tooltip.Root
        bind:open={() => openFile === name, (open) => setOpen(name, open)}
        positioning={{ placement: 'right' }}
      >
        <Tooltip.Trigger class={styles.FileName} data-file={name}>{name}</Tooltip.Trigger>
        <Portal>
          <Tooltip.Positioner class={styles.Positioner}>
            <Tooltip.Content class={styles.Content}>{name}</Tooltip.Content>
          </Tooltip.Positioner>
        </Portal>
      </Tooltip.Root>
    </li>
  {/each}
</ul>
