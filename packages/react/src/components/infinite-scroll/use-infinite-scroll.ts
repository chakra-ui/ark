'use client'

import * as infiniteScroll from '@zag-js/infinite-scroll'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/react'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { Optional } from '../../types.ts'

export interface UseInfiniteScrollProps extends Optional<Omit<infiniteScroll.Props, 'dir' | 'getRootNode'>, 'id'> {}
export interface UseInfiniteScrollReturn extends infiniteScroll.Api<PropTypes> {}

export const useInfiniteScroll = (props: UseInfiniteScrollProps): UseInfiniteScrollReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()

  const context: infiniteScroll.Props = {
    id,
    dir,
    getRootNode,
    ...props,
  }

  const service = useMachine(infiniteScroll.machine, context)
  return infiniteScroll.connect(service, normalizeProps)
}
