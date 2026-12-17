import { type Framework, frameworkLabels } from './frameworks'
import { getPublicUrl } from './get-public-url'

export interface Starter {
  id: string
  label: string
  create: string
}

export const starters: Record<Framework, Starter[]> = {
  react: [
    { id: 'next', label: 'Next.js', create: 'npx create-next-app@latest . --yes' },
    { id: 'vite', label: 'Vite', create: 'npm create vite@latest . -- --template react-ts' },
    { id: 'tanstack-start', label: 'TanStack Start', create: 'npm create @tanstack/start@latest' },
  ],
  solid: [
    { id: 'solid-start', label: 'SolidStart', create: 'npm create solid@latest .' },
    { id: 'vite', label: 'Vite', create: 'npm create vite@latest . -- --template solid-ts' },
  ],
  vue: [
    { id: 'nuxt', label: 'Nuxt', create: 'npm create nuxt@latest .' },
    { id: 'vite', label: 'Vite', create: 'npm create vite@latest . -- --template vue-ts' },
  ],
  svelte: [
    { id: 'sveltekit', label: 'SvelteKit', create: 'npx sv create .' },
    { id: 'vite', label: 'Vite', create: 'npm create vite@latest . -- --template svelte-ts' },
  ],
  web: [{ id: 'vite', label: 'Vite', create: 'npm create vite@latest . -- --template vanilla-ts' }],
}

const skillSource = 'https://github.com/chakra-ui/ark/tree/v6/skills/ark-ui'

const webNote = (framework: Framework) =>
  framework === 'web'
    ? ' Importing @ark-ui/web/<component> registers its custom elements, so import components from a client entry point.'
    : ''

export const getStarter = (framework: Framework, id?: string) =>
  starters[framework].find((starter) => starter.id === id) ?? starters[framework][0]

export function getAgentPrompt(framework: Framework, starterId?: string) {
  const starter = getStarter(framework, starterId)
  return `Add Ark UI to this ${frameworkLabels[framework]} app built with ${starter.label}.
If the folder is empty, scaffold the app first: ${starter.create}

1. Install @ark-ui/${framework}@next with the package manager the project already uses.${webNote(framework)}
2. Install the Ark UI skill: npx skills@latest add ${skillSource}
3. Add this to AGENTS.md, creating the file if it's missing:
   "UI components use Ark UI. Before building one, read ${getPublicUrl(`/llms-${framework}.txt`)}. Ark UI is headless: style each part through its data-{scope}-{part} attribute."
4. Run the build and fix anything it reports.

Then ask me which component to build first.`
}
