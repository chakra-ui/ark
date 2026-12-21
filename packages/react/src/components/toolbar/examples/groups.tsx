import { Toolbar } from '@ark-ui/react/toolbar'
import { BoldIcon, ItalicIcon, Redo2Icon, Undo2Icon } from 'lucide-react'
import { useState } from 'react'
import styles from 'styles/toolbar.module.css'

const versions = ['Draft', 'Draft with intro', 'Draft with intro and summary']

export const Groups = () => {
  const [index, setIndex] = useState(versions.length - 1)
  const [format, setFormat] = useState<string[]>([])

  const toggle = (value: string) =>
    setFormat((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]))
  const last = versions.length - 1

  return (
    <div className={styles.Editor}>
      <Toolbar.Root className={styles.Root} aria-label="Editor">
        <Toolbar.Group value="history" className={styles.Group} aria-label="History">
          <Toolbar.Item
            value="undo"
            className={styles.Item}
            aria-label="Undo"
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
          >
            <Undo2Icon />
          </Toolbar.Item>
          <Toolbar.Item
            value="redo"
            className={styles.Item}
            aria-label="Redo"
            disabled={index === last}
            onClick={() => setIndex((i) => Math.min(last, i + 1))}
          >
            <Redo2Icon />
          </Toolbar.Item>
        </Toolbar.Group>
        <Toolbar.Separator className={styles.Separator} />
        <Toolbar.Group value="style" className={styles.Group} aria-label="Text style">
          <Toolbar.Item
            value="bold"
            className={styles.Item}
            aria-label="Bold"
            aria-pressed={format.includes('bold')}
            onClick={() => toggle('bold')}
          >
            <BoldIcon />
          </Toolbar.Item>
          <Toolbar.Item
            value="italic"
            className={styles.Item}
            aria-label="Italic"
            aria-pressed={format.includes('italic')}
            onClick={() => toggle('italic')}
          >
            <ItalicIcon />
          </Toolbar.Item>
        </Toolbar.Group>
        <Toolbar.Separator className={styles.Separator} />
        <Toolbar.Link value="shortcuts" className={styles.Item} href="#shortcuts">
          Shortcuts
        </Toolbar.Link>
      </Toolbar.Root>
      <p className={styles.Preview} data-format={format.join(' ')}>
        {versions[index]}
      </p>
    </div>
  )
}
