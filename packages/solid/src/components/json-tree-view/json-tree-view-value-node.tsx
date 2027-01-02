import type { JsonNodeElement, JsonNodeHastElement, JsonNodeText } from '@zag-js/utils/json-tree'
import { For, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { Dynamic } from '@solidjs/web'

interface JsonTreeViewValueNodeProps {
  node: JsonNodeHastElement
  renderValue?: (node: JsonNodeHastElement) => JSX.Element
}

export const JsonTreeViewValueNode = (props: JsonTreeViewValueNodeProps): JSX.Element => {
  const element = () => props.node as JsonNodeElement

  return (
    <Show
      when={props.node.type === 'text'}
      fallback={
        <Dynamic
          component={element().tagName}
          data-root={element().properties.root ? '' : undefined}
          data-type={element().properties.nodeType}
          data-kind={element().properties.kind}
        >
          <For each={element().children}>
            {(child) => <JsonTreeViewValueNode node={child} renderValue={props.renderValue} />}
          </For>
        </Dynamic>
      }
    >
      {props.renderValue?.(props.node) ?? (props.node as JsonNodeText).value}
    </Show>
  )
}
