import { Fragment } from 'react'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type UseHighlightFuzzyProps, useHighlightFuzzy } from './use-highlight-fuzzy.ts'

export interface HighlightFuzzyBaseProps extends UseHighlightFuzzyProps {}

export interface HighlightFuzzyProps extends Assign<React.ComponentProps<'mark'>, HighlightFuzzyBaseProps> {}

const splitHighlightFuzzyBaseProps = createSplitProps<HighlightFuzzyBaseProps>()

export const HighlightFuzzy = (props: HighlightFuzzyProps) => {
  if (typeof props.text !== 'string') {
    throw new Error('[ark-ui/highlight] text must be a string')
  }

  const [highlightProps, localProps] = splitHighlightFuzzyBaseProps(props, ['query', 'text'])

  const chunks = useHighlightFuzzy(highlightProps)

  return (
    <Fragment>
      {chunks.map(({ text, match }, i) =>
        match ? (
          <mark key={i} {...localProps}>
            {text}
          </mark>
        ) : (
          <Fragment key={i}>{text}</Fragment>
        ),
      )}
    </Fragment>
  )
}
