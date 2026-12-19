<script lang="ts">
  import { Checkbox } from '@ark-ui/svelte/checkbox'
  import { CheckIcon, MinusIcon } from 'lucide-svelte'
  import styles from 'styles/checkbox.module.css'

  const items = [
    { label: 'React', value: 'react' },
    { label: 'Solid', value: 'solid' },
    { label: 'Vue', value: 'vue' },
    { label: 'Qwik', value: 'qwik', disabled: true },
  ]

  const enabled = items.filter((item) => !item.disabled).map((item) => item.value)

  let value = $state<string[]>([])

  const locked = $derived(value.filter((v) => !enabled.includes(v)))

  function handleSelectAll(checked: boolean) {
    value = checked ? [...locked, ...enabled] : locked
  }

  const selected = $derived(enabled.filter((v) => value.includes(v)).length)
  const allSelected = $derived(selected === enabled.length)
  const indeterminate = $derived(selected > 0 && !allSelected)
</script>

{#snippet CheckboxItem(item: (typeof items)[number])}
  <Checkbox.Root class={styles.Root} value={item.value} disabled={item.disabled}>
    <Checkbox.Control class={styles.Control}>
      <Checkbox.Indicator class={styles.Indicator}>
        <CheckIcon />
      </Checkbox.Indicator>
      <Checkbox.Indicator class={styles.Indicator} indeterminate>
        <MinusIcon />
      </Checkbox.Indicator>
    </Checkbox.Control>
    <Checkbox.Label class={styles.Label}>{item.label}</Checkbox.Label>
    <Checkbox.HiddenInput />
  </Checkbox.Root>
{/snippet}

<div style="display: flex; flex-direction: column; gap: 10px;">
  <output>Selected: {JSON.stringify(value)}</output>

  <Checkbox.Root
    class={styles.Root}
    checked={indeterminate ? 'indeterminate' : allSelected}
    onCheckedChange={(e) => handleSelectAll(!!e.checked)}
  >
    <Checkbox.Control class={styles.Control}>
      <Checkbox.Indicator class={styles.Indicator}>
        <CheckIcon />
      </Checkbox.Indicator>
      <Checkbox.Indicator class={styles.Indicator} indeterminate>
        <MinusIcon />
      </Checkbox.Indicator>
    </Checkbox.Control>
    <Checkbox.Label class={styles.Label}>JSX Frameworks</Checkbox.Label>
    <Checkbox.HiddenInput />
  </Checkbox.Root>

  <Checkbox.Group class={styles.Group} style="margin-inline-start: 1rem;" bind:value name="framework">
    {#each items as item (item.value)}
      {@render CheckboxItem(item)}
    {/each}
  </Checkbox.Group>
</div>
