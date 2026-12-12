import { useEnvironmentContext } from '$lib/providers/environment'
import { useLocaleContext } from '$lib/providers/locale'
import type { Accessor } from '$lib/types'
import * as numberInput from '@zag-js/number-input'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/svelte'
import { type MaybeFunction, ensureProps, runIfFn } from '@zag-js/utils'
import { useFieldContext } from '../field/index.ts'

export interface UseNumberInputProps extends Omit<numberInput.Props, 'dir' | 'field' | 'getRootNode'> {}

export interface UseNumberInputReturn extends Accessor<numberInput.Api<PropTypes>> {}

export const useNumberInput = (props: MaybeFunction<UseNumberInputProps>): UseNumberInputReturn => {
  const env = useEnvironmentContext()
  const locale = useLocaleContext()
  const field = useFieldContext()

  const machineProps = $derived.by(() => {
    const resolvedProps = runIfFn(props)
    ensureProps(resolvedProps, ['id'])
    return {
      ids: {
        label: field?.()?.ids.label,
        input: field?.()?.ids.control,
      },
      dir: locale().dir,
      locale: locale().locale,
      disabled: field?.()?.disabled,
      readOnly: field?.()?.readOnly,
      invalid: field?.()?.invalid,
      required: field?.()?.required,
      field: field?.(),
      getRootNode: env().getRootNode,
      ...resolvedProps,
    }
  })

  const service = useMachine(numberInput.machine, () => machineProps)
  const api = $derived(numberInput.connect(service, normalizeProps))

  return () => api
}
