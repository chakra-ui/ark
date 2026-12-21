import { Toolbar } from '@ark-ui/solid/toolbar'
import { BoldIcon, ItalicIcon, Redo2Icon, Undo2Icon } from 'lucide-solid'
import { createSignal } from 'solid-js'
import styles from 'styles/toolbar.module.css'

const versions = ['Draft', 'Draft with intro', 'Draft with intro and summary']

export const Groups = () => {
  const last = versions.length - 1
  const [index, setIndex] = createSignal(last)
  const [format, setFormat] = createSignal<string[]>([])

  const toggle = (value: string) =>
    setFormat((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]))
  const pressed = (value: string) => (format().includes(value) ? 'true' : 'false')

  return (
    <div class={styles.Editor}>
      <Toolbar.Root class={styles.Root} aria-label="Editor">
        <Toolbar.Group value="history" class={styles.Group} aria-label="History">
          <Toolbar.Item
            value="undo"
            class={styles.Item}
            aria-label="Undo"
            disabled={index() === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
          >
            <Undo2Icon />
          </Toolbar.Item>
          <Toolbar.Item
            value="redo"
            class={styles.Item}
            aria-label="Redo"
            disabled={index() === last}
            onClick={() => setIndex((i) => Math.min(last, i + 1))}
          >
            <Redo2Icon />
          </Toolbar.Item>
        </Toolbar.Group>
        <Toolbar.Separator class={styles.Separator} />
        <Toolbar.Group value="style" class={styles.Group} aria-label="Text style">
          <Toolbar.Item
            value="bold"
            class={styles.Item}
            aria-label="Bold"
            aria-pressed={pressed('bold')}
            onClick={() => toggle('bold')}
          >
            <BoldIcon />
          </Toolbar.Item>
          <Toolbar.Item
            value="italic"
            class={styles.Item}
            aria-label="Italic"
            aria-pressed={pressed('italic')}
            onClick={() => toggle('italic')}
          >
            <ItalicIcon />
          </Toolbar.Item>
        </Toolbar.Group>
        <Toolbar.Separator class={styles.Separator} />
        <Toolbar.Link value="shortcuts" class={styles.Item} href="#shortcuts">
          Shortcuts
        </Toolbar.Link>
      </Toolbar.Root>
      <p class={styles.Preview} data-format={format().join(' ')}>
        {versions[index()]}
      </p>
    </div>
  )
}
