import {
  type HTMLAttributes,
  type MaybeRefOrGetter,
  computed,
  onBeforeUnmount,
  onMounted,
  reactive,
  ref,
  toValue,
  useId,
} from 'vue'
import { useEnvironmentContext } from '../../providers/index.ts'
import { DEFAULT_ENVIRONMENT } from '../../providers/environment/use-environment-context.ts'
import { ariaAttr, dataAttr } from '../../utils/attr.ts'
import { toBooleanValue } from '../../utils/boolean.ts'
import { unrefElement } from '../../utils/unref-element.ts'
import { parts } from './field.anatomy.ts'
import { useFieldsetContext } from '../fieldset/index.ts'
import type { ElementIds } from './field.types.ts'

export interface UseFieldProps {
  /**
   * The id of the field.
   */
  id?: string
  /**
   * The ids of the field parts.
   */
  ids?: ElementIds
  /**
   * Indicates whether the field is required.
   */
  required?: boolean
  /**
   * Indicates whether the field is disabled.
   */
  disabled?: boolean
  /**
   * Indicates whether the field is invalid.
   */
  invalid?: boolean
  /**
   * Indicates whether the field is read-only.
   */
  readOnly?: boolean
  /**
   * The target field item value the label should point to.
   */
  target?: string
}

export type UseFieldReturn = ReturnType<typeof useField>

export const useField = (props: MaybeRefOrGetter<UseFieldProps> = {}) => {
  const env = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const fieldset = useFieldsetContext()

  const isDisabled = () => toValue(props).disabled ?? toBooleanValue(fieldset?.value.disabled)

  const state = reactive({
    hasErrorText: false,
    hasHelperText: false,
  })

  const uid = useId()
  const id = computed(() => toValue(props).id ?? uid)

  const rootRef = ref(null)

  const rootId = computed(() => toValue(props).ids?.root ?? `field::${id.value}`)
  const controlId = computed(() => toValue(props).ids?.control ?? id.value)
  const errorTextId = computed(() => toValue(props).ids?.errorText ?? `field::${id.value}::error-text`)
  const helperTextId = computed(() => toValue(props).ids?.helperText ?? `field::${id.value}::helper-text`)
  const labelId = computed(() => toValue(props).ids?.label ?? `field::${id.value}::label`)

  onMounted(() => {
    const rootNode = unrefElement(rootRef)
    if (!rootNode) return

    const checkTextElements = () => {
      const docOrShadowRoot = env.value.getRootNode() as ShadowRoot | Document
      state.hasErrorText = !!docOrShadowRoot.getElementById(errorTextId.value)
      state.hasHelperText = !!docOrShadowRoot.getElementById(helperTextId.value)
    }

    checkTextElements()

    const win = env.value.getWindow()
    const observer = new win.MutationObserver(checkTextElements)
    observer.observe(rootNode, { childList: true, subtree: true })

    onBeforeUnmount(() => {
      observer.disconnect()
    })
  })

  const getRootProps = () => {
    const values = toValue(props)
    return {
      ...parts.root.attrs,
      id: rootId.value,
      role: 'group',
      'data-disabled': dataAttr(isDisabled()),
      'data-invalid': dataAttr(values.invalid),
      'data-readonly': dataAttr(values.readOnly),
    }
  }

  const targetControlId = computed(() => {
    const target = toValue(props).target
    return target ? `field::${controlId.value}::item::${target}` : undefined
  })

  const getLabelProps = () => {
    const values = toValue(props)
    return {
      ...parts.label.attrs,
      id: labelId.value,
      'data-disabled': dataAttr(isDisabled()),
      'data-invalid': dataAttr(values.invalid),
      'data-readonly': dataAttr(values.readOnly),
      'data-required': dataAttr(values.required),
      htmlFor: targetControlId.value ?? controlId.value,
    }
  }

  const errorMessageId = computed(() => (state.hasErrorText && toValue(props).invalid ? errorTextId.value : undefined))
  const describedById = computed(
    () =>
      [errorMessageId.value, state.hasHelperText ? helperTextId.value : undefined].filter(Boolean).join(' ') ||
      undefined,
  )

  const getControlProps = () => {
    const values = toValue(props)
    return {
      'aria-describedby': describedById.value,
      'aria-invalid': ariaAttr(values.invalid),
      'data-invalid': dataAttr(values.invalid),
      'data-required': dataAttr(values.required),
      'data-readonly': dataAttr(values.readOnly),
      id: controlId.value,
      required: values.required,
      disabled: isDisabled(),
      readOnly: values.readOnly,
    }
  }

  const getInputProps = () => ({
    ...getControlProps(),
    ...parts.input.attrs,
  })

  const getTextareaProps = () => ({
    ...getControlProps(),
    ...parts.textarea.attrs,
  })

  const getSelectProps = () => ({
    ...getControlProps(),
    ...parts.select.attrs,
  })

  const getHelperTextProps = () => {
    return {
      id: helperTextId.value,
      ...parts.helperText.attrs,
      'data-disabled': dataAttr(isDisabled()),
    }
  }

  const getErrorTextProps = (): HTMLAttributes => ({
    id: errorTextId.value,
    ...parts.errorText.attrs,
    'aria-live': 'polite',
  })

  const getRequiredIndicatorProps = (): HTMLAttributes => ({
    'aria-hidden': true,
    ...parts.requiredIndicator.attrs,
  })

  return computed(() => {
    const values = toValue(props)
    return {
      ariaDescribedby: describedById.value,
      ids: {
        root: rootId.value,
        control: controlId.value,
        label: labelId.value,
        errorText: errorTextId.value,
        helperText: helperTextId.value,
      },
      refs: {
        rootRef,
      },
      disabled: isDisabled(),
      invalid: values.invalid,
      readOnly: values.readOnly,
      required: values.required,
      getLabelProps,
      getRootProps,
      getInputProps,
      getTextareaProps,
      getSelectProps,
      getHelperTextProps,
      getErrorTextProps,
      getRequiredIndicatorProps,
    }
  })
}
