import type * as steps from '@zag-js/steps'

import { rootOf } from '../../utils/define.js'

export const root = 'ark-steps'

export const itemTag = 'ark-steps-item'

export const itemAttributes = ['value', 'hidden', 'optional', 'locked', 'invalid', 'completed']

const toItem = (el: Element): steps.StepItem => ({
  value: el.getAttribute('value') ?? '',
  hidden: el.hasAttribute('hidden'),
  optional: el.hasAttribute('optional'),
  locked: el.hasAttribute('locked'),
  invalid: el.hasAttribute('invalid'),
  completed: el.hasAttribute('completed'),
})

export const readItems = (el: HTMLElement): steps.StepItem[] => {
  const items = Array.from(el.querySelectorAll(itemTag)).filter((item) => rootOf(item, root) === el)
  return items.map(toItem)
}

export const itemValueOf = (part: Element) => part.closest(itemTag)?.getAttribute('value') ?? null
