import { Toolbar } from '@ark-ui/react/toolbar'
import { BoldIcon, ItalicIcon, LinkIcon, UnderlineIcon } from 'lucide-react'
import { useState } from 'react'
import styles from 'styles/toolbar.module.css'

const formats = [
  { value: 'bold', label: 'Bold', icon: BoldIcon },
  { value: 'italic', label: 'Italic', icon: ItalicIcon },
  { value: 'underline', label: 'Underline', icon: UnderlineIcon },
]

export const Basic = () => {
  const [active, setActive] = useState<string[]>(['bold'])

  const toggle = (value: string) =>
    setActive((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]))

  return (
    <div className={styles.Editor}>
      <Toolbar.Root className={styles.Root} aria-label="Formatting">
        {formats.map(({ value, label, icon: Icon }) => (
          <Toolbar.Item
            key={value}
            value={value}
            className={styles.Item}
            aria-label={label}
            aria-pressed={active.includes(value)}
            onClick={() => toggle(value)}
          >
            <Icon />
          </Toolbar.Item>
        ))}
        <Toolbar.Separator className={styles.Separator} />
        <Toolbar.Item value="link" className={styles.Item}>
          <LinkIcon /> Insert link
        </Toolbar.Item>
      </Toolbar.Root>
      <p className={styles.Preview} data-format={active.join(' ')}>
        The quarterly report is ready for review.
      </p>
    </div>
  )
}
