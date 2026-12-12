import * as editable from '@zag-js/editable'
import { str } from '../../utils/attrs.js'
import { defineRoot } from '../../utils/define.js'
import { withField } from '../../utils/field.js'
import { root } from './shared.js'

defineRoot<editable.Api>({
  properties: ['getValueText', 'canEdit', 'validate', 'finalFocusEl', 'ids'],

  tag: root,
  machine: editable.machine,
  connect: editable.connect,
  attributes: ['value', 'editing-value', 'default-editing-value', 'activation-mode', 'disabled'],
  actions: {
    edit: (api, options?: editable.EditOptions) => api.edit(options),
    commit: (api) => api.commit(),
    cancel: (api) => api.cancel(),
  },
  props: (el) => {
    const {
      invalid: _invalid,
      required: _required,
      readOnly,
      ...props
    } = withField(
      el,
      'input',
      {
        getValueText: () => str(el, 'value') ?? '',
        editingValue: str(el, 'editing-value'),
        defaultEditingValue: str(el, 'default-editing-value'),
        activationMode: str<editable.ActivationMode>(el, 'activation-mode'),
        disabled: el.hasAttribute('disabled'),
        invalid: false,
        readOnly: false,
        required: false,
      },
      { label: false },
    )
    return { ...props, canEdit: readOnly ? () => false : undefined }
  },
  events: {
    onCommit: 'commit',
    onCancel: 'cancel',
    onEditingValueChange: 'editingvaluechange',
    onInteractOutside: 'interactoutside',
  },
})
