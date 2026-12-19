import '@ark-ui/web/steps'

import button from 'styles/button.module.css'
import field from 'styles/field.module.css'
import styles from 'styles/steps.module.css'

const items = [
  { value: 'details', title: 'Details' },
  { value: 'region', title: 'Region' },
  { value: 'review', title: 'Review' },
]

const step = ({ value, title }: (typeof items)[number], index: number) => /* html */ `
  <ark-steps-item class="${styles.Item}" value="${value}">
    <ark-steps-trigger>
      <button class="${styles.Trigger}">
        <ark-steps-indicator class="${styles.Indicator}">${index + 1}</ark-steps-indicator>
        <span>${title}</span>
      </button>
    </ark-steps-trigger>
    <ark-steps-separator class="${styles.Separator}"></ark-steps-separator>
  </ark-steps-item>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-steps class="${styles.Root}" linear>
    <ark-steps-list class="${styles.List}">${items.map(step).join('')}</ark-steps-list>

    <ark-steps-content class="${styles.Content}" value="details">
      <div class="${field.Root}" data-step="details">
        <label class="${field.Label}" for="project-name">Project name</label>
        <input id="project-name" class="${field.Input}" />
        <span class="${field.ErrorText}" hidden></span>
      </div>
    </ark-steps-content>

    <ark-steps-content class="${styles.Content}" value="region">
      <div class="${field.Root}" data-step="region">
        <label class="${field.Label}" for="project-region">Region</label>
        <select id="project-region" class="${field.Select}">
          <option value="">Select a region</option>
          <option value="us-east">US East</option>
          <option value="eu-west">EU West</option>
        </select>
        <span class="${field.ErrorText}" hidden></span>
      </div>
    </ark-steps-content>

    <ark-steps-content class="${styles.Content}" value="review">
      Create <strong data-name></strong> in <span data-region></span>.
    </ark-steps-content>

    <ark-steps-completed-content class="${styles.CompletedContent}">Creating project...</ark-steps-completed-content>

    <div class="${styles.Actions}">
      <ark-steps-prev-trigger><button class="${button.Root}">Back</button></ark-steps-prev-trigger>
      <ark-steps-next-trigger><button class="${button.Root}" data-variant="solid">Next</button></ark-steps-next-trigger>
    </div>
  </ark-steps>`

  const stepsEl = root.querySelector('ark-steps')!
  const name = root.querySelector<HTMLInputElement>('#project-name')!
  const region = root.querySelector<HTMLSelectElement>('#project-region')!
  const touched = new Set<string>()

  const errorsOf = (): Record<string, string | undefined> => ({
    details: name.value.trim().length < 3 ? 'Name must be at least 3 characters' : undefined,
    region: region.value ? undefined : 'Pick a region',
  })

  const render = () => {
    const errors = errorsOf()
    items.forEach((item, index) => {
      const itemEl = root.querySelector(`ark-steps-item[value="${item.value}"]`)!
      itemEl.toggleAttribute('invalid', !!errors[item.value])
      const showError = touched.has(item.value) && errors[item.value]
      itemEl.querySelector('ark-steps-indicator')!.textContent = showError ? '!' : String(index + 1)
      const fieldEl = root.querySelector<HTMLElement>(`[data-step="${item.value}"]`)
      if (!fieldEl) return
      fieldEl.toggleAttribute('data-invalid', !!showError)
      const errorText = fieldEl.querySelector<HTMLElement>(`.${field.ErrorText}`)!
      errorText.hidden = !showError
      errorText.textContent = showError || ''
    })
    root.querySelector('[data-name]')!.textContent = name.value
    root.querySelector('[data-region]')!.textContent = region.value
  }

  const completedContent = root.querySelector('ark-steps-completed-content')!
  let timer: ReturnType<typeof setTimeout> | undefined

  stepsEl.addEventListener('complete', () => {
    completedContent.textContent = 'Creating project...'
    clearTimeout(timer)
    timer = setTimeout(() => {
      completedContent.textContent = 'Project created.'
    }, 800)
  })

  name.addEventListener('input', render)
  region.addEventListener('change', render)
  stepsEl.addEventListener('navigationblocked', (event) => {
    const { reason, blockedBy } = event.detail
    if (reason === 'invalid' && blockedBy) touched.add(blockedBy)
    render()
  })
  render()
}
