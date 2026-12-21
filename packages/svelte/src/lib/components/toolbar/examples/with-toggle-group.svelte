<script lang="ts">
  import { ToggleGroup } from '@ark-ui/svelte/toggle-group'
  import { Toolbar } from '@ark-ui/svelte/toolbar'
  import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon, BoldIcon, ItalicIcon } from 'lucide-svelte'
  import styles from 'styles/toolbar.module.css'

  const formats = [
    { value: 'bold', label: 'Bold', icon: BoldIcon },
    { value: 'italic', label: 'Italic', icon: ItalicIcon },
  ]

  const alignments = [
    { value: 'left', label: 'Align left', icon: AlignLeftIcon },
    { value: 'center', label: 'Align center', icon: AlignCenterIcon },
    { value: 'right', label: 'Align right', icon: AlignRightIcon },
  ]

  let format = $state<string[]>([])
  let align = $state(['left'])
</script>

<div class={styles.Editor}>
  <Toolbar.Root class={styles.Root} aria-label="Formatting">
    <Toolbar.Context>
      {#snippet render(toolbar)}
        <ToggleGroup.Root
          class={styles.Group}
          aria-label="Text style"
          ids={{ item: toolbar().getItemId }}
          rovingFocus={false}
          multiple
          bind:value={format}
        >
          {#each formats as item (item.value)}
            <Toolbar.Item value={item.value}>
              {#snippet render(props)}
                <ToggleGroup.Item value={item.value} {...props({ class: styles.Item, 'aria-label': item.label })}>
                  <item.icon />
                </ToggleGroup.Item>
              {/snippet}
            </Toolbar.Item>
          {/each}
        </ToggleGroup.Root>
        <Toolbar.Separator class={styles.Separator} />
        <ToggleGroup.Root
          class={styles.Group}
          aria-label="Text alignment"
          ids={{ item: toolbar().getItemId }}
          rovingFocus={false}
          deselectable={false}
          bind:value={align}
        >
          {#each alignments as item (item.value)}
            <Toolbar.Item value={item.value}>
              {#snippet render(props)}
                <ToggleGroup.Item value={item.value} {...props({ class: styles.Item, 'aria-label': item.label })}>
                  <item.icon />
                </ToggleGroup.Item>
              {/snippet}
            </Toolbar.Item>
          {/each}
        </ToggleGroup.Root>
      {/snippet}
    </Toolbar.Context>
  </Toolbar.Root>
  <p class={styles.Preview} data-format={format.join(' ')} data-align={align[0]}>Meeting notes, Thursday 10:00</p>
</div>
