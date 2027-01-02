import type { ComponentProps } from '@solidjs/web'
import { For, Show, untrack } from 'solid-js'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { ark } from '../factory.tsx'
import { type UseHighlightFuzzyProps, useHighlightFuzzy } from './use-highlight-fuzzy.ts'

export interface HighlightFuzzyBaseProps extends UseHighlightFuzzyProps {}

export interface HighlightFuzzyProps extends Assign<ComponentProps<'mark'>, HighlightFuzzyBaseProps> {}

export const HighlightFuzzy = (props: HighlightFuzzyProps) => {
  if (typeof untrack(() => props.text) !== 'string') {
    throw new Error('[ark-ui/highlight] text must be a string')
  }

  const [highlightProps, localProps] = createSplitProps<HighlightFuzzyBaseProps>()(props, ['query', 'text'])

  const chunks = useHighlightFuzzy(highlightProps)

  return (
    <For each={chunks()}>
      {(chunk) => (
        <Show when={chunk.match} fallback={chunk.text}>
          <ark.mark {...localProps}>{chunk.text}</ark.mark>
        </Show>
      )}
    </For>
  )
}
