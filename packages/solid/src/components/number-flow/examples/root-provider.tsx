import { NumberFlow, useNumberFlow } from '@ark-ui/solid/number-flow'
import { createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/number-flow.module.css'

export const RootProvider = () => {
  const [value, setValue] = createSignal(6800)
  const numberFlow = useNumberFlow(() => ({ value: value() }))

  return (
    <div class={styles.Card}>
      <span class={styles.Label}>Daily steps</span>
      <NumberFlow.RootProvider value={numberFlow} class={`${styles.Root} ${styles.Display}`}>
        <NumberFlow.Segments />
        <NumberFlow.HiddenValueText />
      </NumberFlow.RootProvider>
      <div class={styles.Actions}>
        <button type="button" class={button.Root} onClick={() => setValue((v) => v - 500)}>
          -500
        </button>
        <button type="button" class={button.Root} onClick={() => setValue((v) => v + 500)}>
          +500
        </button>
      </div>
    </div>
  )
}
