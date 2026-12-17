import { type AccessibilityDocKey, type DataAttrDocKey, getAccessibilityDoc, getDataAttrDoc } from '@zag-js/docs'
import { frameworkExample } from '~/components/example'
import { cmdMap } from '~/components/install-cmd'
import { getAgentPrompt, getUpgradePrompt } from '~/lib/agent-prompt'
import { type Framework, frameworkLabels } from '~/lib/frameworks'
import { getChangelogContent, isChangelogSlug } from './changelog'
import { replaceContextType } from './mdx-transform'
import type { PageMeta } from './source'
import { getRawBySlug } from './source'
import { types } from './types-source'

// Constants for regex patterns
const PATTERNS = {
  // `<ExampleCode />` is the code-only variant; both inline the same source
  EXAMPLE: /<Example(?:Code)?\s+(?:(?:id="[^"]*"|component="[^"]*")\s*)+\s*\/>/g,
  EXAMPLE_ID: /id="([^"]*)"/,
  EXAMPLE_COMPONENT: /component="([^"]*)"/,
  ANATOMY: /<Anatomy\s+id="[^"]*"\s*\/>/g,
  COMPONENT_PREVIEW: /<ComponentPreview\s+id="[^"]*"\s*\/>/g,
  FAQ: /## FAQ\s*<Faq\s*\/>/g,
  IMAGES: /\/images/g,
} as const

// Quick links and templates
const TEMPLATES = {
  NEXTJS: 'https://stackblitz.com/edit/github-qcm2dskf',
  SOLID: 'https://stackblitz.com/edit/github-1hgkbbln',
  NUXT: 'https://stackblitz.com/edit/github-s3sg6syq',
} as const

// Component replacement functions
const replaceQuickstart = () =>
  [
    `- [Next.js Template](${TEMPLATES.NEXTJS})`,
    `- [Solid Start Template](${TEMPLATES.SOLID})`,
    `- [Nuxt Template](${TEMPLATES.NUXT})`,
  ].join('\n')

const replaceAgentSetup = (framework: string) =>
  ['Setup prompt for a coding agent:', '', '```md', getAgentPrompt(framework as Framework), '```'].join('\n')

const replaceUpgradePrompt = (framework: string) =>
  framework === 'web' ? '' : ['```md', getUpgradePrompt(framework as Exclude<Framework, 'web'>), '```'].join('\n')

const replaceInstallCmd = (framework: string) =>
  [
    '```bash',
    Object.values(cmdMap)
      .map((cmd) => `${cmd} @ark-ui/${framework}`)
      .join('\n// or\n'),
    '```',
  ].join('\n')

// Accessibility documentation
const replaceKeyboardTable = (id: string) => {
  try {
    const keyboardDoc = getAccessibilityDoc(id as AccessibilityDocKey)
    return keyboardDoc.keyboard
      .map((item) => {
        return [`**\`${item.keys.join(' + ')}\`**`, `Description: ${item.description}`].join('\n')
      })
      .join('\n\n')
  } catch {
    return ''
  }
}

type Part = (typeof types)[number]['parts'][keyof (typeof types)[number]['parts']]

// Component type formatting
const formatPropTypes = (props: NonNullable<Part['props']>) =>
  Object.entries(props ?? {}).map(([propName, propDetails]) =>
    [
      `**\`${propName}\`**`,
      `Type: \`${propDetails.type}\``,
      `Required: ${propDetails.isRequired ? 'true' : 'false'}`,
      `Default Value: \`${propDetails.defaultValue}\``,
      `Description: ${propDetails.description}`,
    ].join('\n'),
  )

const formatEmitTypes = (emits: NonNullable<Part['emits']>) =>
  Object.entries(emits ?? {}).map(([emitName, emitDetails]) =>
    [`**\`${emitName}\`**`, `Type: \`${emitDetails.type}\``, `Description: ${emitDetails.description}`].join('\n'),
  )

const formatDataAttributes = (key: string, id: string) => {
  try {
    const dataAttrDoc = getDataAttrDoc(id as DataAttrDocKey)
    const dataAttrForPart = dataAttrDoc[key as DataAttrDocKey]
    return Object.entries(dataAttrForPart)
      .map(([key, value]) => `**\`${key}\`**: ${value}`)
      .join('\n')
  } catch {
    return ''
  }
}

const formatComponentType = (key: string, part: Part, id: string) => {
  const lines = [`### ${key}`, '#### Props', ...formatPropTypes(part.props)]

  if (part.emits) {
    lines.push('#### Emits', ...formatEmitTypes(part.emits))
  }

  const dataAttrItems = formatDataAttributes(key, id)
  if (dataAttrItems) {
    lines.push('#### Data Attributes', dataAttrItems)
  }

  return lines.join('\n\n')
}

const replaceComponentTypes = (id: string, framework: string) => {
  const api = types.find((type) => type.component === id && type.framework === framework)
  if (!api) return ''

  return Object.entries(api.parts)
    .sort(([key]) => (key === 'Root' ? -1 : 1))
    .map(([key, part]) => formatComponentType(key, part, id))
    .join('\n\n')
}

// renders a light/dark image pair; markdown keeps the alt text and one src
const THEME_IMAGE_RE = /<ThemeImage\s([\s\S]*?)\/>/g

// `<ComponentTypes id="radio-group" replace={{ 'radio-group': 'segment-group' }} />`
const COMPONENT_TYPES_RE = /<ComponentTypes\s+id="([^"]*)"([^>]*?)\/>/g

const applyReplacements = (content: string, rest: string) => {
  const map = rest.match(/replace=\{\{([\s\S]*?)\}\}/)
  if (!map) return content

  let res = content
  for (const [, from, to] of map[1].matchAll(/'([^']*)'\s*:\s*'([^']*)'/g)) {
    res = res.replaceAll(from, to)
  }
  return res
}

const FRAMEWORK_ONLY_RE = /<FrameworkOnly\s+framework=(?:"([^"]*)"|\{\[([^\]]*)\]\})\s*>([\s\S]*?)<\/FrameworkOnly>/g

const replaceFrameworkOnly = (content: string, framework: string) =>
  content.replace(FRAMEWORK_ONLY_RE, (_, single: string | undefined, list: string | undefined, body: string) => {
    const allowed = single ? [single] : (list ?? '').split(',').map((value) => value.trim().replace(/['"]/g, ''))
    return allowed.includes(framework) ? body.trim() : ''
  })

const replaceExamples = async (content: string, page: PageMeta, framework: Framework) => {
  const examples = content.match(PATTERNS.EXAMPLE) || []
  let res = content

  for (const example of examples) {
    const idMatch = example.match(PATTERNS.EXAMPLE_ID)
    const componentMatch = example.match(PATTERNS.EXAMPLE_COMPONENT)

    const id = idMatch?.[1]
    if (!id) continue

    const component = componentMatch?.[1] || page.slug.split('/')[1]
    const { code, extension, found } = await frameworkExample(framework, component, id)
    res = res.replace(
      example,
      found
        ? `\`\`\`${extension}\n${code}\`\`\``
        : `_This example isn't available for ${frameworkLabels[framework]} yet._`,
    )
  }

  return res
}

export const cleanupPageContent = async (page: PageMeta, framework: Framework) => {
  const raw = isChangelogSlug(page.slug) ? getChangelogContent(framework) : await getRawBySlug(page.slug)
  if (!raw) return ''
  let res = replaceFrameworkOnly(replaceContextType(raw), framework)

  // Remove unwanted components
  res = res.replace(PATTERNS.ANATOMY, '')
  res = res.replace(PATTERNS.COMPONENT_PREVIEW, '')
  res = res.replace(PATTERNS.FAQ, '')
  res = res.replace(PATTERNS.IMAGES, 'https://ark-ui.com/images')

  // Replace components with their content
  res = res.replace(THEME_IMAGE_RE, (_, attrs: string) => {
    const alt = attrs.match(/alt="([^"]*)"/)?.[1] ?? ''
    const src = attrs.match(/srcLight="([^"]*)"/)?.[1] ?? ''
    return src ? `![${alt}](${src})` : ''
  })
  res = res.replace(/<AgentSetup\s*\/>/g, replaceAgentSetup(framework))
  res = res.replace(/<UpgradePrompt\s*\/>/g, replaceUpgradePrompt(framework))
  res = res.replace(/<Quickstart\s*\/>/g, replaceQuickstart())
  res = res.replace(/<InstallCmd\s*\/>/g, replaceInstallCmd(framework))
  res = res.replace(/<KeyBindingsTable\s+id="([^"]*)"\s*\/>/g, (_, id) => replaceKeyboardTable(id))
  res = res.replace(COMPONENT_TYPES_RE, (_, id: string, rest: string) =>
    applyReplacements(replaceComponentTypes(id, framework), rest),
  )

  res = await replaceExamples(res, page, framework)

  return res
}
