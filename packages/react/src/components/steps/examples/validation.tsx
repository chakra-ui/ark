import { Steps } from '@ark-ui/react/steps'
import { useTimeout } from '@ark-ui/react/timers'
import { useState } from 'react'
import button from 'styles/button.module.css'
import field from 'styles/field.module.css'
import styles from 'styles/steps.module.css'

export const Validation = () => {
  const [name, setName] = useState('')
  const [region, setRegion] = useState('')
  const [touched, setTouched] = useState<string[]>([])
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle')
  const timeout = useTimeout()

  const createProject = () => {
    setStatus('saving')
    timeout.start(800, () => setStatus('saved'))
  }

  const errors: Record<string, string | undefined> = {
    details: name.trim().length < 3 ? 'Name must be at least 3 characters' : undefined,
    region: region ? undefined : 'Pick a region',
  }

  const items = [
    { value: 'details', title: 'Details', invalid: !!errors.details },
    { value: 'region', title: 'Region', invalid: !!errors.region },
    { value: 'review', title: 'Review' },
  ]

  const showError = (value: string) => touched.includes(value) && errors[value]

  return (
    <Steps.Root
      className={styles.Root}
      items={items}
      linear
      onComplete={createProject}
      onNavigationBlocked={(e) => {
        if (e.reason === 'invalid' && e.blockedBy) setTouched((prev) => [...prev, e.blockedBy as string])
      }}
    >
      <Steps.List className={styles.List}>
        {items.map((item, index) => (
          <Steps.Item className={styles.Item} key={item.value} value={item.value}>
            <Steps.Trigger className={styles.Trigger}>
              <Steps.Indicator className={styles.Indicator}>{showError(item.value) ? '!' : index + 1}</Steps.Indicator>
              <span>{item.title}</span>
            </Steps.Trigger>
            <Steps.Separator className={styles.Separator} />
          </Steps.Item>
        ))}
      </Steps.List>

      <Steps.Content className={styles.Content} value="details">
        <div className={field.Root} data-invalid={showError('details') ? '' : undefined}>
          <label className={field.Label} htmlFor="project-name">
            Project name
          </label>
          <input id="project-name" className={field.Input} value={name} onChange={(e) => setName(e.target.value)} />
          {showError('details') && <span className={field.ErrorText}>{errors.details}</span>}
        </div>
      </Steps.Content>

      <Steps.Content className={styles.Content} value="region">
        <div className={field.Root} data-invalid={showError('region') ? '' : undefined}>
          <label className={field.Label} htmlFor="project-region">
            Region
          </label>
          <select
            id="project-region"
            className={field.Select}
            value={region}
            onChange={(e) => setRegion(e.target.value)}
          >
            <option value="">Select a region</option>
            <option value="us-east">US East</option>
            <option value="eu-west">EU West</option>
          </select>
          {showError('region') && <span className={field.ErrorText}>{errors.region}</span>}
        </div>
      </Steps.Content>

      <Steps.Content className={styles.Content} value="review">
        Create <strong>{name}</strong> in {region}.
      </Steps.Content>

      <Steps.CompletedContent className={styles.CompletedContent}>
        {status === 'saved' ? 'Project created.' : 'Creating project...'}
      </Steps.CompletedContent>

      <div className={styles.Actions}>
        <Steps.PrevTrigger className={button.Root}>Back</Steps.PrevTrigger>
        <Steps.NextTrigger className={button.Root} data-variant="solid">
          Next
        </Steps.NextTrigger>
      </div>
    </Steps.Root>
  )
}
