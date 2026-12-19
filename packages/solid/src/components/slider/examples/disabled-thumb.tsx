import { Slider } from '@ark-ui/solid/slider'
import styles from 'styles/slider.module.css'

export const DisabledThumb = () => (
  <Slider.Root class={styles.Root} defaultValue={[20, 80]}>
    <Slider.Label class={styles.Label}>Price range</Slider.Label>
    <Slider.Control class={styles.Control}>
      <Slider.Track class={styles.Track}>
        <Slider.Range class={styles.Range} />
      </Slider.Track>
      <Slider.Thumb index={0} disabled class={styles.Thumb}>
        <Slider.HiddenInput />
      </Slider.Thumb>
      <Slider.Thumb index={1} class={styles.Thumb}>
        <Slider.HiddenInput />
      </Slider.Thumb>
    </Slider.Control>
  </Slider.Root>
)
