import { createSessionStorage, useStorage } from '@ark-ui/react/storage'
import button from 'styles/button.module.css'
import field from 'styles/field.module.css'
import styles from 'styles/storage.module.css'

const draftStorage = createSessionStorage({ key: 'ark-demo:reply-draft', defaultValue: '' })

export const SessionStorage = () => {
  const draft = useStorage({ storage: draftStorage })

  return (
    <div className={styles.Draft}>
      <label className={field.Label} htmlFor="reply-draft">
        Reply
      </label>
      <textarea
        id="reply-draft"
        className={field.Textarea}
        rows={4}
        placeholder="Write a reply…"
        value={draft.value}
        onChange={(event) => draft.set(event.currentTarget.value)}
      />
      <div className={styles.Actions}>
        <span>{draft.value ? 'Draft saved for this tab' : 'Type, then reload: the draft stays'}</span>
        <button className={button.Root} disabled={!draft.value} onClick={() => draft.remove()}>
          Discard draft
        </button>
      </div>
    </div>
  )
}
