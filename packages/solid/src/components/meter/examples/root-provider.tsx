import { Meter, useMeter } from '@ark-ui/solid/meter'
import { createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/meter.module.css'

export const RootProvider = () => {
  const [value, setValue] = createSignal(40)
  const meter = useMeter(() => ({ value: value() }))

  return (
    <div class={styles.Stack}>
      <Meter.RootProvider class={styles.Root} value={meter}>
        <Meter.Label class={styles.Label}>Daily goal</Meter.Label>
        <Meter.ValueText class={styles.ValueText} />
        <Meter.Track class={styles.Track}>
          <Meter.Indicator class={styles.Indicator} />
        </Meter.Track>
      </Meter.RootProvider>
      <div class="hstack">
        <button type="button" class={button.Root} onClick={() => setValue((v) => Math.max(v - 10, meter().min))}>
          -10
        </button>
        <button type="button" class={button.Root} onClick={() => setValue((v) => Math.min(v + 10, meter().max))}>
          +10
        </button>
        <button type="button" class={button.Root} onClick={() => setValue(meter().max)}>
          Complete
        </button>
      </div>
    </div>
  )
}
