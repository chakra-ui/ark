import type { VirtualItem } from '@zag-js/virtualizer'

import type {
  CreateListVirtualizerOptions,
  CreateListVirtualizerReturn,
  CreateWindowVirtualizerOptions,
  CreateWindowVirtualizerReturn,
} from './create.js'
import { adoptDisplay, asChild } from '../../utils/define.js'

import { composed, contentOf, defined, number, reuse, templateOf, withoutSemantics } from './dom.js'
import { renderVirtualItems, spreadVirtualizerProps } from './render.js'

const listAttributes = [
  'count',
  'item-size',
  'estimated-item-size',
  'overscan',
  'gap',
  'orientation',
  'padding-start',
  'padding-end',
]

type ListLike = CreateListVirtualizerReturn | CreateWindowVirtualizerReturn
type ListLikeOptions = CreateListVirtualizerOptions | CreateWindowVirtualizerOptions

export abstract class ListLikeVirtualizerElement<V extends ListLike, O extends ListLikeOptions> extends HTMLElement {
  static observedAttributes = listAttributes

  renderItem?: (element: HTMLElement, item: VirtualItem) => void

  #options: Partial<O> = {}
  #virtualizer: V | undefined
  #cleanup: VoidFunction | undefined

  protected abstract create(options: O): V
  protected abstract contentTag: string
  protected abstract itemTag: string

  get virtualizer(): V | undefined {
    return this.#virtualizer
  }

  get options(): Partial<O> {
    return this.#options
  }

  set options(value: Partial<O>) {
    this.#options = value
    this.#update()
  }

  get count(): number {
    return number(this, 'count') ?? 0
  }

  set count(value: number) {
    this.setAttribute('count', String(value))
  }

  #resolve(): O {
    const itemSize = number(this, 'item-size')

    return {
      estimatedItemSize: number(this, 'estimated-item-size') ?? 40,
      ...defined({
        count: this.count,
        itemSize,
        overscan: number(this, 'overscan'),
        gap: number(this, 'gap'),
        orientation: this.getAttribute('orientation') ?? undefined,
        paddingStart: number(this, 'padding-start'),
        paddingEnd: number(this, 'padding-end'),
      }),
      ...this.#options,
    } as unknown as O
  }

  connectedCallback() {
    adoptDisplay(this, 'block')

    const virtualizer = this.create(this.#resolve())
    const content = contentOf(this, this.contentTag)
    const template = templateOf(content)

    const renderItem = (item: VirtualItem, element?: HTMLElement) => {
      const next = reuse(element, template, this.itemTag, String(item.index))

      const target = asChild(next.element) ?? next.element

      if (next.fresh) this.renderItem?.(target, item)

      const itemProps = virtualizer.getItemProps(item)
      spreadVirtualizerProps(target, target.localName === this.itemTag ? itemProps : withoutSemantics(itemProps))

      return next.element
    }

    const render = () => {
      const rootProps = virtualizer.getRootProps()
      spreadVirtualizerProps(this, composed(this) ? withoutSemantics(rootProps) : rootProps)
      spreadVirtualizerProps(content, virtualizer.getContentProps())
      renderVirtualItems(content, virtualizer.getVirtualItems(), (item) => item.key, renderItem)
    }

    const rootProps = virtualizer.getRootProps()
    spreadVirtualizerProps(this, composed(this) ? withoutSemantics(rootProps) : rootProps)

    this.#virtualizer = virtualizer
    const unsubscribe = virtualizer.subscribe(render)
    const frame = requestAnimationFrame(() => {
      virtualizer.attach(this)
      render()
    })

    this.#cleanup = () => {
      cancelAnimationFrame(frame)
      unsubscribe?.()
      virtualizer.destroy()
    }
  }

  disconnectedCallback() {
    this.#cleanup?.()
    this.#cleanup = undefined
    this.#virtualizer = undefined
  }

  attributeChangedCallback() {
    this.#update()
  }

  #update() {
    this.#virtualizer?.updateOptions(this.#resolve())
  }

  /** Re-runs `renderItem` for every rendered item, e.g. after the data behind them changed. */
  refresh() {
    for (const element of this.querySelectorAll<HTMLElement>(`:scope > ${this.contentTag} > [data-index]`)) {
      delete element.dataset.index
    }

    this.#update()
  }
}
