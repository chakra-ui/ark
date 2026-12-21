import { Tooltip } from '@ark-ui/solid/tooltip'
import { createSignal } from 'solid-js'
import { Portal } from '@solidjs/web'
import styles from 'styles/tooltip.module.css'

export const DisabledReason = () => {
  const [title, setTitle] = createSignal('')
  const [published, setPublished] = createSignal(false)
  const blocked = () => title().trim() === ''

  return (
    <div class={styles.Publish}>
      <input
        class={styles.TitleInput}
        placeholder="Post title"
        aria-label="Post title"
        value={title()}
        onInput={(event) => {
          setTitle(event.currentTarget.value)
          setPublished(false)
        }}
      />
      <Tooltip.Root disabled={!blocked()}>
        <Tooltip.Trigger
          class={styles.Trigger}
          aria-disabled={blocked() ? 'true' : 'false'}
          onClick={() => {
            if (!blocked()) setPublished(true)
          }}
        >
          {published() ? 'Published' : 'Publish'}
        </Tooltip.Trigger>
        <Portal>
          <Tooltip.Positioner class={styles.Positioner}>
            <Tooltip.Content class={styles.Content}>Add a title before publishing</Tooltip.Content>
          </Tooltip.Positioner>
        </Portal>
      </Tooltip.Root>
    </div>
  )
}
