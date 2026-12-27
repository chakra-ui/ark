import { cacheLife } from 'next/cache'
import { getHighlighter } from '~/lib/highlighter'
import { Tabs } from '~/components/ui/tabs'
import { CodePreview } from '../code-preview'
import { frameworkLabels } from '~/lib/frameworks'
import * as snippets from './code-snippets'

const frameworks = {
  react: { lang: 'tsx', theme: 'github-dark-default' },
  solid: { lang: 'tsx', theme: 'github-dark-default' },
  vue: { lang: 'vue', theme: 'github-dark-default' },
  svelte: { lang: 'svelte', theme: 'github-dark-default' },
  web: { lang: 'html', theme: 'github-dark-default' },
} as const

export const CodeExamples = async () => {
  'use cache'
  cacheLife('max')
  const highlighter = await getHighlighter()
  return (
    <Tabs.Root
      defaultValue="react"
      variant="line"
      borderWidth="1px"
      borderRadius="lg"
      overflow="hidden"
      bg="gray.dark.2"
    >
      <Tabs.List
        bg="gray.dark.a2"
        boxShadow="none"
        borderBottomWidth="1px"
        borderBottomColor="gray.dark.5"
        pt="2"
        px="4"
      >
        {(Object.keys(frameworks) as (keyof typeof frameworks)[]).map((framework) => (
          <Tabs.Trigger key={framework} value={framework} color="gray.dark.11" _selected={{ color: 'white' }}>
            {frameworkLabels[framework]}
          </Tabs.Trigger>
        ))}
        <Tabs.Indicator />
      </Tabs.List>
      {Object.entries(snippets).map(async ([key, code]) => {
        const html = highlighter.codeToHtml(code, frameworks[key as keyof typeof frameworks])
        return (
          <Tabs.Content key={key} value={key} pt="0">
            <CodePreview code={code} html={html} />
          </Tabs.Content>
        )
      })}
    </Tabs.Root>
  )
}
