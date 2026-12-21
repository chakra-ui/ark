import { Portal } from '@ark-ui/react/portal'
import { Tooltip } from '@ark-ui/react/tooltip'
import { useState } from 'react'
import styles from 'styles/tooltip.module.css'

export const DisabledReason = () => {
  const [title, setTitle] = useState('')
  const [published, setPublished] = useState(false)
  const blocked = title.trim() === ''

  return (
    <div className={styles.Publish}>
      <input
        className={styles.TitleInput}
        placeholder="Post title"
        aria-label="Post title"
        value={title}
        onChange={(event) => {
          setTitle(event.target.value)
          setPublished(false)
        }}
      />
      <Tooltip.Root disabled={!blocked}>
        <Tooltip.Trigger
          className={styles.Trigger}
          aria-disabled={blocked}
          onClick={() => {
            if (!blocked) setPublished(true)
          }}
        >
          {published ? 'Published' : 'Publish'}
        </Tooltip.Trigger>
        <Portal>
          <Tooltip.Positioner className={styles.Positioner}>
            <Tooltip.Content className={styles.Content}>Add a title before publishing</Tooltip.Content>
          </Tooltip.Positioner>
        </Portal>
      </Tooltip.Root>
    </div>
  )
}
