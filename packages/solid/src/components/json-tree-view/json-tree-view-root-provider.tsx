import type { JsonNode } from '@zag-js/utils/json-tree'
import { createMemo, untrack } from 'solid-js'
import { splitProps } from '../../utils/split-props.ts'
import type { JSX } from '@solidjs/web'
import { TreeView } from '../tree-view/index.tsx'
import { JsonTreeViewPropsProvider } from './json-tree-view-props-context.ts'
import type { UseJsonTreeViewReturn } from './use-json-tree-view.ts'

export interface JsonTreeViewRootProviderProps extends Omit<TreeView.RootProviderProps<JsonNode>, 'value'> {
  value: UseJsonTreeViewReturn
}

export const JsonTreeViewRootProvider = (props: JsonTreeViewRootProviderProps): JSX.Element => {
  const [localProps, restProps] = splitProps(props, ['value'])

  const treeView = createMemo(() => {
    const { options: _, ...rest } = localProps.value()
    return rest
  })

  return (
    <JsonTreeViewPropsProvider value={untrack(() => localProps.value().options)}>
      <TreeView.RootProvider data-scope="json-tree-view" value={treeView} {...restProps} />
    </JsonTreeViewPropsProvider>
  )
}
