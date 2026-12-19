import { Slider } from '@ark-ui/react/slider'
import styles from 'styles/slider.module.css'

export const LogScale = () => (
  <Slider.Root className={styles.Root} min={20} max={20000} defaultValue={[440]} scale="log">
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <Slider.Label className={styles.Label}>Frequency</Slider.Label>
      <Slider.ValueText className={styles.ValueText}>
        <Slider.Context>{(slider) => `${slider.value[0]} Hz`}</Slider.Context>
      </Slider.ValueText>
    </div>
    <Slider.Control className={styles.Control}>
      <Slider.Track className={styles.Track}>
        <Slider.Range className={styles.Range} />
      </Slider.Track>
      <Slider.Thumb index={0} className={styles.Thumb}>
        <Slider.HiddenInput />
      </Slider.Thumb>
    </Slider.Control>
  </Slider.Root>
)
