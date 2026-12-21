import { Toolbar } from '@ark-ui/solid/toolbar'
import { BoldIcon, ItalicIcon, LinkIcon, UnderlineIcon } from 'lucide-solid'
import { For, createSignal } from 'solid-js'
import { Dynamic } from '@solidjs/web'
import styles from 'styles/toolbar.module.css'

const formats = [
  { value: 'bold', label: 'Bold', icon: BoldIcon },
  { value: 'italic', label: 'Italic', icon: ItalicIcon },
  { value: 'underline', label: 'Underline', icon: UnderlineIcon },
]

export const Basic = () => {
  const [active, setActive] = createSignal<string[]>(['bold'])

  const toggle = (value: string) =>
    setActive((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]))

  return (
    <div class={styles.Editor}>
      <Toolbar.Root class={styles.Root} aria-label="Formatting">
        <For each={formats}>
          {(format) => (
            <Toolbar.Item
              value={format.value}
              class={styles.Item}
              aria-label={format.label}
              aria-pressed={active().includes(format.value) ? 'true' : 'false'}
              onClick={() => toggle(format.value)}
            >
              <Dynamic component={format.icon} />
            </Toolbar.Item>
          )}
        </For>
        <Toolbar.Separator class={styles.Separator} />
        <Toolbar.Item value="link" class={styles.Item}>
          <LinkIcon /> Insert link
        </Toolbar.Item>
      </Toolbar.Root>
      <p class={styles.Preview} data-format={active().join(' ')}>
        The quarterly report is ready for review.
      </p>
    </div>
  )
}
