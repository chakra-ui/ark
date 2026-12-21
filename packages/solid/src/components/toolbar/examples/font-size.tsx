import { NumberInput } from '@ark-ui/solid/number-input'
import { Toolbar } from '@ark-ui/solid/toolbar'
import { MinusIcon, PlusIcon } from 'lucide-solid'
import { createSignal } from 'solid-js'
import styles from 'styles/toolbar.module.css'

const min = 8
const max = 72

export const FontSize = () => {
  const [size, setSize] = createSignal<number | null>(16)
  const current = () => size() ?? 16

  return (
    <div class={styles.Editor}>
      <Toolbar.Root class={styles.Root} aria-label="Formatting">
        <Toolbar.Item
          value="smaller"
          class={styles.Item}
          aria-label="Decrease font size"
          disabled={current() <= min}
          onClick={() => setSize(Math.max(min, current() - 1))}
        >
          <MinusIcon />
        </Toolbar.Item>
        <Toolbar.Context>
          {(toolbar) => (
            <NumberInput.Root
              ids={{ input: toolbar().getItemId('font-size') }}
              min={min}
              max={max}
              value={size()}
              onValueChange={(details) => setSize(details.value)}
            >
              <Toolbar.Input
                value="font-size"
                render={(props) => <NumberInput.Input {...props({ class: styles.Input, 'aria-label': 'Font size' })} />}
              />
            </NumberInput.Root>
          )}
        </Toolbar.Context>
        <Toolbar.Item
          value="larger"
          class={styles.Item}
          aria-label="Increase font size"
          disabled={current() >= max}
          onClick={() => setSize(Math.min(max, current() + 1))}
        >
          <PlusIcon />
        </Toolbar.Item>
      </Toolbar.Root>
      <p class={styles.Preview} style={{ 'font-size': `${current()}px` }}>
        Release notes
      </p>
    </div>
  )
}
