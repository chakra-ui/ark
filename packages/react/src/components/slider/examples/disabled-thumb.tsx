import { Slider } from '@ark-ui/react/slider'
import styles from 'styles/slider.module.css'

export const DisabledThumb = () => (
  <Slider.Root className={styles.Root} defaultValue={[20, 80]}>
    <Slider.Label className={styles.Label}>Price range</Slider.Label>
    <Slider.Control className={styles.Control}>
      <Slider.Track className={styles.Track}>
        <Slider.Range className={styles.Range} />
      </Slider.Track>
      <Slider.Thumb index={0} disabled className={styles.Thumb}>
        <Slider.HiddenInput />
      </Slider.Thumb>
      <Slider.Thumb index={1} className={styles.Thumb}>
        <Slider.HiddenInput />
      </Slider.Thumb>
    </Slider.Control>
  </Slider.Root>
)
