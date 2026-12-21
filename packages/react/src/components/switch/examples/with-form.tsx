import { Fieldset } from '@ark-ui/react/fieldset'
import { Switch } from '@ark-ui/react/switch'
import { useState } from 'react'
import button from 'styles/button.module.css'
import fieldset from 'styles/fieldset.module.css'
import styles from 'styles/switch.module.css'

const channels = [
  { value: 'email', label: 'Email', defaultChecked: true },
  { value: 'push', label: 'Push notifications', defaultChecked: true },
  { value: 'sms', label: 'Text messages', defaultChecked: false },
]

export const WithForm = () => {
  const [saved, setSaved] = useState<string | null>(null)

  return (
    <form
      className="stack"
      onSubmit={(event) => {
        event.preventDefault()
        const selected = new FormData(event.currentTarget).getAll('channel')
        setSaved(selected.length ? selected.join(', ') : 'nothing')
      }}
      onReset={() => setSaved(null)}
    >
      <Fieldset.Root className={fieldset.Root}>
        <Fieldset.Legend className={fieldset.Legend}>Notify me by</Fieldset.Legend>
        {channels.map((channel) => (
          <Switch.Root
            key={channel.value}
            className={styles.Root}
            name="channel"
            value={channel.value}
            defaultChecked={channel.defaultChecked}
          >
            <Switch.Control className={styles.Control}>
              <Switch.Thumb className={styles.Thumb} />
            </Switch.Control>
            <Switch.Label className={styles.Label}>{channel.label}</Switch.Label>
            <Switch.HiddenInput />
          </Switch.Root>
        ))}
      </Fieldset.Root>
      <div className="hstack">
        <button className={button.Root} type="submit">
          Save
        </button>
        <button className={button.Root} type="reset">
          Reset
        </button>
      </div>
      {saved && <output>Saved: {saved}</output>}
    </form>
  )
}
