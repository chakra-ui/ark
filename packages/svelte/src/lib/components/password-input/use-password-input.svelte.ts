import { useEnvironmentContext } from '$lib/providers/environment'
import { useLocaleContext } from '$lib/providers/locale'
import type { Accessor } from '$lib/types'
import * as passwordInput from '@zag-js/password-input'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/svelte'
import { type MaybeFunction, runIfFn } from '@zag-js/utils'
import { useFieldContext } from '../field/index.ts'

export interface UsePasswordInputProps extends Omit<passwordInput.Props, 'dir' | 'field' | 'getRootNode'> {}
export interface UsePasswordInputReturn extends Accessor<passwordInput.Api<PropTypes>> {}

export const usePasswordInput = (props: MaybeFunction<UsePasswordInputProps>): UsePasswordInputReturn => {
  const env = useEnvironmentContext()
  const locale = useLocaleContext()
  const field = useFieldContext()

  const machineProps = $derived.by(() => {
    const resolvedProps = runIfFn(props)
    return {
      ids: {
        input: field?.()?.ids.control,
      },
      dir: locale().dir,
      disabled: field?.()?.disabled,
      readOnly: field?.()?.readOnly,
      invalid: field?.()?.invalid,
      required: field?.()?.required,
      field: field?.(),
      getRootNode: env().getRootNode,
      ...resolvedProps,
    }
  })

  const service = useMachine(passwordInput.machine, () => machineProps)
  const api = $derived(passwordInput.connect(service, normalizeProps))
  return () => api
}
