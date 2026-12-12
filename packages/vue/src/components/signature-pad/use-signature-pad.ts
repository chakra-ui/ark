import * as signaturepad from '@zag-js/signature-pad'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/vue'
import { type ComputedRef, type MaybeRefOrGetter, computed, toValue, useId } from 'vue'
import { DEFAULT_ENVIRONMENT, DEFAULT_LOCALE, useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { EmitFn, Optional } from '../../types.ts'
import { cleanProps } from '../../utils/clean-props.ts'
import { useFieldContext } from '../field/index.ts'
import type { RootEmits } from './signature-pad.types.ts'

export interface UseSignaturePadProps extends Optional<
  Omit<signaturepad.Props, 'dir' | 'field' | 'getRootNode'>,
  'id'
> {}
export interface UseSignaturePadReturn extends ComputedRef<signaturepad.Api<PropTypes>> {}

export const useSignaturePad = (
  props: MaybeRefOrGetter<UseSignaturePadProps> = {},
  emit?: EmitFn<RootEmits>,
): UseSignaturePadReturn => {
  const id = useId()
  const env = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const locale = useLocaleContext(DEFAULT_LOCALE)
  const field = useFieldContext()

  const context = computed<signaturepad.Props>(() => {
    const localProps = toValue<UseSignaturePadProps>(props)

    return {
      id,
      ids: {
        label: field?.value.ids.label,
        hiddenInput: field?.value.ids.control,
      },
      disabled: field?.value.disabled,
      invalid: field?.value.invalid,
      readOnly: field?.value.readOnly,
      required: field?.value.required,
      dir: locale.value.dir,
      getRootNode: env?.value.getRootNode,
      field: field?.value,
      ...cleanProps(localProps),
      onDraw: (details) => {
        emit?.('update:paths', details.paths)
        emit?.('draw', details)
        localProps.onDraw?.(details)
      },
      onDrawEnd: (details) => {
        emit?.('drawEnd', details)
        localProps.onDrawEnd?.(details)
      },
    }
  })

  const service = useMachine(signaturepad.machine, context)
  return computed(() => signaturepad.connect(service, normalizeProps))
}
