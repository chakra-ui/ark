import type * as editable from '@zag-js/editable'
import type { Api as FieldApi } from '@zag-js/field'
import { definePart, wrapped } from '../../utils/define.js'
import { describedBy } from '../../utils/field.js'
import { root } from './shared.js'

const fieldOf = (el: HTMLElement) =>
  (el.parentElement?.closest('ark-field') as (HTMLElement & { api?: FieldApi }) | null)?.api

export const EditableInput = definePart<editable.Api>({
  tag: 'ark-editable-input',
  root,
  target: wrapped('input, textarea'),
  props: (api, el) => {
    const field = fieldOf(el)
    return {
      ...describedBy(el),
      'aria-invalid': field?.invalid || undefined,
      'aria-required': field?.required || undefined,
      ...api.getInputProps(),
    }
  },
})

const previewTarget = (el: HTMLElement) => wrapped('span')(el) ?? el

export const EditablePreview = definePart<editable.Api>({
  tag: 'ark-editable-preview',
  root,
  // An optional wrapped span lets styles written for a span preview apply
  target: previewTarget,
  display: 'block',
  props: (api) => api.getPreviewProps(),
})
