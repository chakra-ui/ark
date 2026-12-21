import { ToggleGroup } from '@ark-ui/react/toggle-group'
import { Toolbar } from '@ark-ui/react/toolbar'
import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon, BoldIcon, ItalicIcon } from 'lucide-react'
import { useState } from 'react'
import styles from 'styles/toolbar.module.css'

const formats = [
  { value: 'bold', label: 'Bold', icon: BoldIcon },
  { value: 'italic', label: 'Italic', icon: ItalicIcon },
]

const alignments = [
  { value: 'left', label: 'Align left', icon: AlignLeftIcon },
  { value: 'center', label: 'Align center', icon: AlignCenterIcon },
  { value: 'right', label: 'Align right', icon: AlignRightIcon },
]

export const WithToggleGroup = () => {
  const [format, setFormat] = useState<string[]>([])
  const [align, setAlign] = useState(['left'])

  return (
    <div className={styles.Editor}>
      <Toolbar.Root className={styles.Root} aria-label="Formatting">
        <Toolbar.Context>
          {(toolbar) => (
            <>
              <ToggleGroup.Root
                className={styles.Group}
                aria-label="Text style"
                ids={{ item: toolbar.getItemId }}
                rovingFocus={false}
                multiple
                value={format}
                onValueChange={(details) => setFormat(details.value)}
              >
                {formats.map(({ value, label, icon: Icon }) => (
                  <Toolbar.Item
                    key={value}
                    value={value}
                    render={
                      <ToggleGroup.Item value={value} className={styles.Item} aria-label={label}>
                        <Icon />
                      </ToggleGroup.Item>
                    }
                  />
                ))}
              </ToggleGroup.Root>
              <Toolbar.Separator className={styles.Separator} />
              <ToggleGroup.Root
                className={styles.Group}
                aria-label="Text alignment"
                ids={{ item: toolbar.getItemId }}
                rovingFocus={false}
                deselectable={false}
                value={align}
                onValueChange={(details) => setAlign(details.value)}
              >
                {alignments.map(({ value, label, icon: Icon }) => (
                  <Toolbar.Item
                    key={value}
                    value={value}
                    render={
                      <ToggleGroup.Item value={value} className={styles.Item} aria-label={label}>
                        <Icon />
                      </ToggleGroup.Item>
                    }
                  />
                ))}
              </ToggleGroup.Root>
            </>
          )}
        </Toolbar.Context>
      </Toolbar.Root>
      <p className={styles.Preview} data-format={format.join(' ')} data-align={align[0]}>
        Meeting notes, Thursday 10:00
      </p>
    </div>
  )
}
