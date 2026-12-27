import { useEnvironmentContext } from '$lib/providers/environment'
import { escapeSelectorValue } from '@zag-js/dom-query'
import { getContext } from 'svelte'
import { ToolbarContextKey, type UseToolbarContext } from './use-toolbar-context.ts'

interface UseGroupToolbarProps {
  id: () => string
  part: { attr: string }
}

const isInToolbar = (el: Element) =>
  el.closest('[role=toolbar], [role=dialog], [role=alertdialog], [role=menu]')?.getAttribute('role') === 'toolbar'

export const useGroupToolbar = ({ id, part }: UseGroupToolbarProps) => {
  const toolbar = getContext<UseToolbarContext | undefined>(ToolbarContextKey)
  const environment = useEnvironmentContext()
  let inPopup = $state(false)

  $effect(() => {
    if (!toolbar) return
    const root = (environment().getRootNode() as Document).querySelector(
      `[${part.attr}="${escapeSelectorValue(id())}"]`,
    )
    if (root) inPopup = !isInToolbar(root)
  })

  return () => (inPopup ? undefined : toolbar?.())
}
