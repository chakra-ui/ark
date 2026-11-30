import * as drawer from '@zag-js/drawer'
import { normalizeProps, spreadProps } from '@zag-js/vanilla'

import { adoptDisplay, targetOf } from '../../utils/define.js'

export const stackTag = 'ark-drawer-stack'

const stores = new WeakMap<Element, drawer.DrawerStack>()

// Keyed by host, so a drawer that connects before its stack upgrades still finds the same store
const storeOf = (host: Element) => {
  let store = stores.get(host)
  if (!store) {
    store = drawer.createStack()
    stores.set(host, store)
  }
  return store
}

export const stackOf = (el: Element): drawer.DrawerStack | undefined => {
  const host = el.parentElement?.closest(stackTag)
  return host ? storeOf(host) : undefined
}

export class DrawerStackElement extends HTMLElement {
  /** The store the drawers inside this element report to. */
  get stack(): drawer.DrawerStack {
    return storeOf(this)
  }

  get snapshot(): drawer.DrawerStackSnapshot {
    return this.stack.getSnapshot()
  }

  get api(): drawer.DrawerStackApi {
    return drawer.connectStack(this.snapshot, normalizeProps)
  }

  connectedCallback() {
    adoptDisplay(this, 'contents')
  }
}

let uid = 0

function defineStackPart(
  tag: string,
  props: (api: drawer.DrawerStackApi) => Record<string, unknown>,
): typeof HTMLElement {
  class StackPart extends HTMLElement {
    private scope = `${tag}-${++uid}`
    private node: HTMLElement | null = null
    private unsubscribe: VoidFunction | undefined

    connectedCallback() {
      adoptDisplay(this, 'block')
      const store = stackOf(this)
      if (!store) return
      const render = () => {
        const target = targetOf(this)
        if (this.node && this.node !== target) spreadProps(this.node, {}, this.scope)
        this.node = target
        spreadProps(target, props(drawer.connectStack(store.getSnapshot(), normalizeProps)), this.scope)
      }
      this.unsubscribe = store.subscribe(render)
      render()
    }

    disconnectedCallback() {
      this.unsubscribe?.()
      this.unsubscribe = undefined
      if (this.node) spreadProps(this.node, {}, this.scope)
      this.node = null
    }
  }

  if (!customElements.get(tag)) customElements.define(tag, StackPart)
  return StackPart
}

if (!customElements.get(stackTag)) customElements.define(stackTag, DrawerStackElement)

export const DrawerIndent = defineStackPart('ark-drawer-indent', (api) => api.getIndentProps())

export const DrawerIndentBackground = defineStackPart('ark-drawer-indent-background', (api) =>
  api.getIndentBackgroundProps(),
)
