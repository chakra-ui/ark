import { escapeSelectorValue } from '@zag-js/dom-query'
import { type Accessor, createEffect, createSignal, useContext } from 'solid-js'
import { useEnvironmentContext } from '../../providers/index.tsx'
import { ToolbarStateContext, type UseToolbarContext } from './use-toolbar-context.ts'

interface UseGroupToolbarProps {
  id: Accessor<string>
  part: { attr: string }
}

const isInToolbar = (el: Element) =>
  el.closest('[role=toolbar], [role=dialog], [role=alertdialog], [role=menu]')?.getAttribute('role') === 'toolbar'

export const useGroupToolbar = ({
  id,
  part,
}: UseGroupToolbarProps): Accessor<ReturnType<UseToolbarContext> | undefined> => {
  const toolbar = useContext(ToolbarStateContext) as UseToolbarContext | null
  const environment = useEnvironmentContext()
  const [inPopup, setInPopup] = createSignal(false)
  if (!toolbar) return () => undefined

  createEffect(id, (id) => {
    const root = (environment().getRootNode() as Document).querySelector(`[${part.attr}="${escapeSelectorValue(id)}"]`)
    if (root) setInPopup(!isInToolbar(root))
  })

  return () => (inPopup() ? undefined : toolbar())
}
