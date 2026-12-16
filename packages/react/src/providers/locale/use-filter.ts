'use client'

import { type FilterOptions, type FilterReturn, createFilter } from '@zag-js/utils/search'
import { useMemo } from 'react'
import { useLocaleContext } from './use-locale-context.ts'

export interface UseFilterProps extends FilterOptions {}

export function useFilter(props: UseFilterProps): UseFilterReturn {
  const env = useLocaleContext()
  const locale = props.locale ?? env.locale
  const key = JSON.stringify(props)
  return useMemo(() => createFilter({ ...JSON.parse(key), locale }), [locale, key])
}

export interface UseFilterReturn extends FilterReturn {}
