<script lang="ts">
  import { NumberInput } from '@ark-ui/svelte/number-input'
  import { Toolbar } from '@ark-ui/svelte/toolbar'
  import { MinusIcon, PlusIcon } from 'lucide-svelte'
  import styles from 'styles/toolbar.module.css'

  const min = 8
  const max = 72

  let size = $state<number | null>(16)
  const current = $derived(size ?? 16)
</script>

<div class={styles.Editor}>
  <Toolbar.Root class={styles.Root} aria-label="Formatting">
    <Toolbar.Item
      value="smaller"
      class={styles.Item}
      aria-label="Decrease font size"
      disabled={current <= min}
      onclick={() => (size = Math.max(min, current - 1))}
    >
      <MinusIcon />
    </Toolbar.Item>
    <Toolbar.Context>
      {#snippet render(toolbar)}
        <NumberInput.Root ids={{ input: toolbar().getItemId('font-size') }} {min} {max} bind:value={size}>
          <Toolbar.Input value="font-size">
            {#snippet render(props)}
              <NumberInput.Input {...props({ class: styles.Input, 'aria-label': 'Font size' })} />
            {/snippet}
          </Toolbar.Input>
        </NumberInput.Root>
      {/snippet}
    </Toolbar.Context>
    <Toolbar.Item
      value="larger"
      class={styles.Item}
      aria-label="Increase font size"
      disabled={current >= max}
      onclick={() => (size = Math.min(max, current + 1))}
    >
      <PlusIcon />
    </Toolbar.Item>
  </Toolbar.Root>
  <p class={styles.Preview} style:font-size="{current}px">Release notes</p>
</div>
