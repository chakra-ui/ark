import type * as tagsInput from '@zag-js/tags-input'
import { definePart, wrapped, wrappedButton } from '../../utils/define.js'
import { repeat, templateOf } from '../../utils/repeat.js'
import { itemOf, root } from './shared.js'
import { describedBy } from '../../utils/field.js'

const autoText = new WeakSet<HTMLElement>()

export const TagsInputLabel = definePart<tagsInput.Api>({
  tag: 'ark-tags-input-label',
  root,
  props: (api) => api.getLabelProps(),
})

export const TagsInputControl = definePart<tagsInput.Api>({
  tag: 'ark-tags-input-control',
  root,
  props: (api) => api.getControlProps(),
  render: (api, el) => {
    const template = templateOf(el)
    if (!template) return
    // Keyed by index, so a tag being edited keeps its node and input focus
    repeat(
      template,
      api.value,
      (_, index) => String(index),
      (node, value, index) => {
        node.setAttribute('index', String(index))
        node.setAttribute('value', value)
      },
    )
  },
})

export const TagsInputInput = definePart<tagsInput.Api>({
  tag: 'ark-tags-input-input',
  root,
  target: wrapped('input'),
  props: (api, el) => ({ ...describedBy(el), ...api.getInputProps() }),
})

export const TagsInputClearTrigger = definePart<tagsInput.Api>({
  tag: 'ark-tags-input-clear-trigger',
  root,
  target: wrappedButton,
  props: (api) => api.getClearTriggerProps(),
})

const validityInput = (el: HTMLElement) => {
  const input = el.querySelector<HTMLInputElement>(':scope > input:not([type=hidden])')
  if (input) return input
  const created = el.ownerDocument.createElement('input')
  el.prepend(created)
  return created
}

function syncTagInputs(el: HTMLElement, api: tagsInput.Api) {
  const inputs = Array.from(el.querySelectorAll<HTMLInputElement>(':scope > input[type=hidden]'))
  for (const input of inputs.slice(api.value.length)) input.remove()

  api.value.forEach((value, index) => {
    const input = inputs[index] ?? el.appendChild(el.ownerDocument.createElement('input'))
    const props = api.getHiddenInputProps({ value }) as Record<string, unknown>
    for (const [key, prop] of Object.entries(props)) {
      if (key.startsWith('data-')) input.setAttribute(key, String(prop))
    }
    input.type = 'hidden'
    input.value = value
    input.disabled = !!props.disabled
    if (props.name) input.name = String(props.name)
    else input.removeAttribute('name')
    if (props.form) input.setAttribute('form', String(props.form))
    else input.removeAttribute('form')
  })
}

export const TagsInputHiddenInput = definePart<tagsInput.Api>({
  tag: 'ark-tags-input-hidden-input',
  root,
  target: validityInput,
  props: (api, el) => ({ ...describedBy(el), ...api.getHiddenInputProps() }),
  render: (api, el) => syncTagInputs(el, api),
})

export const TagsInputItem = definePart<tagsInput.Api, tagsInput.ItemState>({
  tag: 'ark-tags-input-item',
  root,
  attributes: ['index', 'value', 'disabled'],
  display: 'inline-block',
  props: (api, el) => api.getItemProps(itemOf(el)),
  state: (api, el) => api.getItemState(itemOf(el)),
})

export const TagsInputItemPreview = definePart<tagsInput.Api, tagsInput.ItemState>({
  tag: 'ark-tags-input-item-preview',
  root,
  display: 'inline-block',
  props: (api, el) => api.getItemPreviewProps(itemOf(el)),
  state: (api, el) => api.getItemState(itemOf(el)),
})

export const TagsInputItemText = definePart<tagsInput.Api, tagsInput.ItemState>({
  tag: 'ark-tags-input-item-text',
  root,
  display: 'inline',
  setup: (el) => {
    if (!el.firstChild) autoText.add(el)
  },
  props: (api, el) => api.getItemTextProps(itemOf(el)),
  state: (api, el) => api.getItemState(itemOf(el)),
  render: (_, el) => {
    if (autoText.has(el)) el.textContent = itemOf(el).value
  },
})

export const TagsInputItemInput = definePart<tagsInput.Api, tagsInput.ItemState>({
  tag: 'ark-tags-input-item-input',
  root,
  target: wrapped('input'),
  props: (api, el) => api.getItemInputProps(itemOf(el)),
  state: (api, el) => api.getItemState(itemOf(el)),
})

export const TagsInputItemRemoveTrigger = definePart<tagsInput.Api, tagsInput.ItemState>({
  tag: 'ark-tags-input-item-remove-trigger',
  root,
  target: wrappedButton,
  props: (api, el) => api.getItemRemoveTriggerProps(itemOf(el)),
  state: (api, el) => api.getItemState(itemOf(el)),
})
