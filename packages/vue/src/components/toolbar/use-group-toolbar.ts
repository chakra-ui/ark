import { escapeSelectorValue } from '@zag-js/dom-query'
import { computed, onMounted, ref } from 'vue'
import { DEFAULT_ENVIRONMENT, useEnvironmentContext } from '../../providers/index.ts'
import { useToolbarContext } from './use-toolbar-context.ts'

interface UseGroupToolbarProps {
  id: () => string
  part: { attr: string }
}

const isInToolbar = (el: Element) =>
  el.closest('[role=toolbar], [role=dialog], [role=alertdialog], [role=menu]')?.getAttribute('role') === 'toolbar'

export const useGroupToolbar = ({ id, part }: UseGroupToolbarProps) => {
  const toolbar = useToolbarContext()
  const environment = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const inPopup = ref(false)

  onMounted(() => {
    if (!toolbar) return
    const root = (environment.value.getRootNode() as Document).querySelector(
      `[${part.attr}="${escapeSelectorValue(id())}"]`,
    )
    if (root) inPopup.value = !isInToolbar(root)
  })

  return computed(() => (inPopup.value ? undefined : toolbar?.value))
}
