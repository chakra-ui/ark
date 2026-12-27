'use client'

import { escapeSelectorValue } from '@zag-js/dom-query'
import { useContext, useState } from 'react'
import { useEnvironmentContext } from '../../providers/index.ts'
import { useSafeLayoutEffect } from '../../utils/use-safe-layout-effect.ts'
import { ToolbarStateContext, type UseToolbarContext } from './use-toolbar-context.ts'

interface UseGroupToolbarProps {
  id: string
  part: { attr: string }
}

const isInToolbar = (el: Element) =>
  el.closest('[role=toolbar], [role=dialog], [role=alertdialog], [role=menu]')?.getAttribute('role') === 'toolbar'

export const useGroupToolbar = ({ id, part }: UseGroupToolbarProps): UseToolbarContext | undefined => {
  const toolbar = useContext(ToolbarStateContext)
  const { getRootNode } = useEnvironmentContext()
  const [inPopup, setInPopup] = useState(false)

  useSafeLayoutEffect(() => {
    if (!toolbar) return
    const root = (getRootNode() as Document).querySelector(`[${part.attr}="${escapeSelectorValue(id)}"]`)
    if (root) setInPopup(!isInToolbar(root))
  })

  return inPopup ? undefined : toolbar
}
