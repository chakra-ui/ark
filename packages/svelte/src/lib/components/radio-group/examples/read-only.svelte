<script lang="ts">
  import { RadioGroup } from '@ark-ui/svelte/radio-group'
  import styles from 'styles/radio-group.module.css'

  const cycles = ['Monthly', 'Yearly']
</script>

<RadioGroup.Root class={styles.Root} defaultValue="yearly" readOnly>
  <RadioGroup.Label class={styles.Label}>Billing cycle (set by your admin)</RadioGroup.Label>
  {#each cycles as cycle}
    <RadioGroup.Item class={styles.Item} value={cycle.toLowerCase()}>
      <RadioGroup.ItemControl class={styles.ItemControl} />
      <RadioGroup.ItemText class={styles.ItemText}>{cycle}</RadioGroup.ItemText>
      <RadioGroup.ItemHiddenInput />
    </RadioGroup.Item>
  {/each}
</RadioGroup.Root>
