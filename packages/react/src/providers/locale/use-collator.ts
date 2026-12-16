'use client'

import { createCollator } from '@zag-js/i18n-utils'
import { useLocaleContext } from './use-locale-context.ts'
import { useMemo } from 'react'

export interface UseCollatorProps extends Intl.CollatorOptions {
  locale?: string
}

export function useCollator(props: UseCollatorProps = {}): Intl.Collator {
  const env = useLocaleContext()
  const locale = props.locale ?? env.locale
  const { locale: _, ...options } = props
  const key = JSON.stringify(options)
  return useMemo(() => createCollator(locale, JSON.parse(key)), [locale, key])
}
