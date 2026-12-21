import { NumberInput } from '@ark-ui/react/number-input'
import { Toolbar } from '@ark-ui/react/toolbar'
import { MinusIcon, PlusIcon } from 'lucide-react'
import { useState } from 'react'
import styles from 'styles/toolbar.module.css'

const min = 8
const max = 72

export const FontSize = () => {
  const [size, setSize] = useState<number | null>(16)
  const current = size ?? 16

  return (
    <div className={styles.Editor}>
      <Toolbar.Root className={styles.Root} aria-label="Formatting">
        <Toolbar.Item
          value="smaller"
          className={styles.Item}
          aria-label="Decrease font size"
          disabled={current <= min}
          onClick={() => setSize(Math.max(min, current - 1))}
        >
          <MinusIcon />
        </Toolbar.Item>
        <Toolbar.Context>
          {(toolbar) => (
            <NumberInput.Root
              ids={{ input: toolbar.getItemId('font-size') }}
              min={min}
              max={max}
              value={size}
              onValueChange={(details) => setSize(details.value)}
            >
              <Toolbar.Input
                value="font-size"
                render={<NumberInput.Input className={styles.Input} aria-label="Font size" />}
              />
            </NumberInput.Root>
          )}
        </Toolbar.Context>
        <Toolbar.Item
          value="larger"
          className={styles.Item}
          aria-label="Increase font size"
          disabled={current >= max}
          onClick={() => setSize(Math.min(max, current + 1))}
        >
          <PlusIcon />
        </Toolbar.Item>
      </Toolbar.Root>
      <p className={styles.Preview} style={{ fontSize: `${current}px` }}>
        Release notes
      </p>
    </div>
  )
}
