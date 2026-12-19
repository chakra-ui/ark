<script lang="ts">
  import { Slider } from '@ark-ui/svelte/slider'
  import styles from 'styles/slider.module.css'
</script>

<Slider.Root class={styles.Root} min={20} max={20000} defaultValue={[440]} scale="log">
  <div style="display: flex; justify-content: space-between">
    <Slider.Label class={styles.Label}>Frequency</Slider.Label>
    <Slider.ValueText class={styles.ValueText}>
      <Slider.Context>
        {#snippet render(slider)}
          {slider().value[0]} Hz
        {/snippet}
      </Slider.Context>
    </Slider.ValueText>
  </div>
  <Slider.Control class={styles.Control}>
    <Slider.Track class={styles.Track}>
      <Slider.Range class={styles.Range} />
    </Slider.Track>
    <Slider.Thumb index={0} class={styles.Thumb}>
      <Slider.HiddenInput />
    </Slider.Thumb>
  </Slider.Control>
</Slider.Root>
