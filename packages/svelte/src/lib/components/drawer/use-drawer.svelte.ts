import { useEnvironmentContext } from '$lib/providers/environment'
import { useLocaleContext } from '$lib/providers/locale'
import { usePopupParentContext } from '$lib/utils/popup-parent'
import type { Accessor } from '$lib/types'
import * as drawer from '@zag-js/drawer'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/svelte'
import { type MaybeFunction, runIfFn } from '@zag-js/utils'
import { useDrawerStackStore } from './use-drawer-stack-store.ts'

export interface UseDrawerProps extends Omit<drawer.Props, 'dir' | 'getRootNode' | 'defaultSnapPoint' | 'parentId'> {
  defaultSnapPoint?: drawer.SnapPoint | undefined
}
export interface UseDrawerReturn extends Accessor<drawer.Api<PropTypes> & { id: string | undefined }> {}

export const useDrawer = (props: MaybeFunction<UseDrawerProps>): UseDrawerReturn => {
  const env = useEnvironmentContext()
  const parentId = usePopupParentContext()
  const locale = useLocaleContext()
  const stack = useDrawerStackStore()

  const machineProps = $derived.by(() => {
    const resolvedProps = runIfFn(props)
    return {
      dir: locale().dir,
      getRootNode: env().getRootNode,
      stack,
      parentId: parentId?.(),
      ...resolvedProps,
    }
  })

  const service = useMachine(drawer.machine, () => machineProps)
  const api = $derived({ ...drawer.connect(service, normalizeProps), id: service.scope.id })
  return () => api
}
