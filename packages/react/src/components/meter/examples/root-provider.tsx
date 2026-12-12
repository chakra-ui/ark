import { Meter, useMeter } from '@ark-ui/react/meter'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/meter.module.css'

export const RootProvider = () => {
  const [value, setValue] = useState(40)
  const meter = useMeter({ value })

  return (
    <div className={styles.Stack}>
      <Meter.RootProvider className={styles.Root} value={meter}>
        <Meter.Label className={styles.Label}>Daily goal</Meter.Label>
        <Meter.ValueText className={styles.ValueText} />
        <Meter.Track className={styles.Track}>
          <Meter.Indicator className={styles.Indicator} />
        </Meter.Track>
      </Meter.RootProvider>
      <div className="hstack">
        <button type="button" className={button.Root} onClick={() => setValue((v) => Math.max(v - 10, meter.min))}>
          -10
        </button>
        <button type="button" className={button.Root} onClick={() => setValue((v) => Math.min(v + 10, meter.max))}>
          +10
        </button>
        <button type="button" className={button.Root} onClick={() => setValue(meter.max)}>
          Complete
        </button>
      </div>
    </div>
  )
}
