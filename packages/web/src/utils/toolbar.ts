import type { Api } from '@zag-js/toolbar'
import { mergeProps } from '@zag-js/vanilla'

type Dict = Record<string, any>
type ToolbarEl = HTMLElement & { api?: Api }

export function toolbarOf(el: HTMLElement): Api | undefined {
  const parent = el.parentElement?.closest<ToolbarEl>('ark-toolbar, [role=dialog], [role=alertdialog], [role=menu]')
  return parent?.localName === 'ark-toolbar' ? parent.api : undefined
}

export function withToolbarItem(el: HTMLElement, props: Dict, item: { value: string; disabled: boolean }): Dict {
  const toolbar = toolbarOf(el)
  return toolbar ? mergeProps(props, toolbar.getItemProps(item)) : props
}

const lastState = new WeakMap<HTMLElement, string>()

export function refreshGroups(api: Api, el: HTMLElement) {
  const key = [api.focusedValue, api.disabled, api.orientation].join()
  if (lastState.get(el) === key) return
  lastState.set(el, key)
  for (const group of el.querySelectorAll<HTMLElement & { requestRender?: VoidFunction }>(
    'ark-toggle-group, ark-segment-group',
  )) {
    group.requestRender?.()
  }
}
