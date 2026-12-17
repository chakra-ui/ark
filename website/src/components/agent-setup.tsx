'use client'

import { Portal } from '@ark-ui/react/portal'
import {
  SiClaude,
  SiCursor,
  SiGithubcopilot,
  SiMarkdown,
  SiNextdotjs,
  SiNuxt,
  SiSolid,
  SiSvelte,
  SiTanstack,
  SiVite,
} from '@icons-pack/react-simple-icons'
import { CheckIcon, CopyIcon, XIcon } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { type ComponentType, useState } from 'react'
import { Box, Flex, HStack, Stack } from 'styled-system/jsx'
import { Button } from '~/components/ui/button'
import { Dialog } from '~/components/ui/dialog'
import { IconButton } from '~/components/ui/icon-button'
import { RadioButtonGroup } from '~/components/ui/radio-button-group'
import { getAgentPrompt, getStarter, getUpgradePrompt, starters } from '~/lib/agent-prompt'
import { type Framework, frameworkFromPathname, frameworkLabels, frameworks } from '~/lib/frameworks'

const starterIcons: Record<string, ComponentType<{ size?: number }>> = {
  next: SiNextdotjs,
  vite: SiVite,
  'tanstack-start': SiTanstack,
  'solid-start': SiSolid,
  nuxt: SiNuxt,
  sveltekit: SiSvelte,
}

const CopyLabel = (props: { copied: boolean; label: string }) => (
  <Box as="span" display="grid">
    <Box as="span" gridArea="1 / 1" visibility={props.copied ? 'hidden' : 'visible'}>
      {props.label}
    </Box>
    <Box as="span" gridArea="1 / 1" visibility={props.copied ? 'visible' : 'hidden'} aria-live="polite">
      {props.copied ? 'Copied' : ''}
    </Box>
  </Box>
)

const useCopied = () => {
  const [copied, setCopied] = useState(false)
  const copy = (text: string) =>
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  return { copied, copy }
}

export const AgentSetup = () => {
  const framework = frameworkFromPathname(usePathname())
  const { copied, copy } = useCopied()

  return (
    <HStack gap="3" flexWrap="wrap" className="not-prose">
      <AgentSetupDialog framework={framework} />
      <Button variant="outline" onClick={() => copy(getAgentPrompt(framework))}>
        <HStack gap="1.5" aria-hidden>
          <SiClaude size={16} />
          <SiCursor size={16} />
          <SiGithubcopilot size={16} />
        </HStack>
        <CopyLabel copied={copied} label="Copy setup prompt" />
      </Button>
    </HStack>
  )
}

const AgentSetupDialog = (props: { framework: Framework }) => {
  const [framework, setFramework] = useState<Framework>(props.framework)
  const [starterId, setStarterId] = useState<string>()
  const { copied, copy } = useCopied()

  const starter = getStarter(framework, starterId)
  const prompt = getAgentPrompt(framework, starter.id)

  return (
    <Dialog.Root
      onOpenChange={(details) => {
        if (!details.open) return
        setFramework(props.framework)
        setStarterId(undefined)
      }}
    >
      <Dialog.Trigger asChild>
        <Button>Set up with your agent</Button>
      </Dialog.Trigger>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content p="6" width="full" maxW="2xl">
            <Stack gap="6">
              <Stack gap="1">
                <Dialog.Title textStyle="lg">Set up Ark UI with your agent</Dialog.Title>
                <Dialog.Description textStyle="sm">
                  Choose your stack, then paste the prompt into Claude Code, Cursor or Codex.
                </Dialog.Description>
              </Stack>

              <RadioButtonGroup.Root
                size="sm"
                variant="outline"
                flexDirection="column"
                alignItems="flex-start"
                gap="2"
                value={framework}
                onValueChange={(details) => {
                  if (!details.value) return
                  setFramework(details.value as Framework)
                  setStarterId(undefined)
                }}
              >
                <RadioButtonGroup.Label textStyle="xs" color="fg.muted" textTransform="uppercase">
                  Framework
                </RadioButtonGroup.Label>
                <Flex gap="2" flexWrap="wrap">
                  {frameworks.map((value) => (
                    <RadioButtonGroup.Item key={value} value={value}>
                      <RadioButtonGroup.ItemControl />
                      <RadioButtonGroup.ItemText>{frameworkLabels[value]}</RadioButtonGroup.ItemText>
                      <RadioButtonGroup.ItemHiddenInput />
                    </RadioButtonGroup.Item>
                  ))}
                </Flex>
              </RadioButtonGroup.Root>

              <RadioButtonGroup.Root
                size="sm"
                variant="outline"
                flexDirection="column"
                alignItems="flex-start"
                gap="2"
                value={starter.id}
                onValueChange={(details) => details.value && setStarterId(details.value)}
              >
                <RadioButtonGroup.Label textStyle="xs" color="fg.muted" textTransform="uppercase">
                  Starter
                </RadioButtonGroup.Label>
                <Flex gap="2" flexWrap="wrap">
                  {starters[framework].map((item) => {
                    const Icon = starterIcons[item.id]
                    return (
                      <RadioButtonGroup.Item key={item.id} value={item.id} gap="1.5">
                        <RadioButtonGroup.ItemControl />
                        {Icon && <Icon size={14} aria-hidden />}
                        <RadioButtonGroup.ItemText>{item.label}</RadioButtonGroup.ItemText>
                        <RadioButtonGroup.ItemHiddenInput />
                      </RadioButtonGroup.Item>
                    )
                  })}
                </Flex>
              </RadioButtonGroup.Root>

              <Box borderWidth="1px" borderRadius="l2" overflow="hidden">
                <HStack gap="2" px="3" py="2" borderBottomWidth="1px" textStyle="sm" color="fg.muted">
                  <SiMarkdown size={16} aria-hidden />
                  prompt.md
                </HStack>
                <Box
                  as="pre"
                  m="0"
                  p="3"
                  color="gray.dark.12"
                  textStyle="xs"
                  whiteSpace="pre-wrap"
                  maxH="64"
                  overflowY="auto"
                  fontFamily="mono"
                >
                  {prompt}
                </Box>
              </Box>

              <HStack justify="flex-end">
                <Button onClick={() => copy(prompt)}>
                  {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
                  <CopyLabel copied={copied} label="Copy prompt" />
                </Button>
              </HStack>
            </Stack>
            <Dialog.CloseTrigger asChild position="absolute" top="3" right="3">
              <IconButton aria-label="Close" variant="ghost" size="sm">
                <XIcon />
              </IconButton>
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  )
}

export const UpgradePrompt = () => {
  const framework = frameworkFromPathname(usePathname())
  const { copied, copy } = useCopied()
  if (framework === 'web') return null
  const prompt = getUpgradePrompt(framework)

  return (
    <Stack gap="3" className="not-prose">
      <Box>
        <Button variant="outline" onClick={() => copy(prompt)}>
          {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
          <CopyLabel copied={copied} label="Copy upgrade prompt" />
        </Button>
      </Box>
      <Box
        as="pre"
        m="0"
        p="3"
        borderRadius="l2"
        color="gray.dark.12"
        textStyle="xs"
        whiteSpace="pre-wrap"
        fontFamily="mono"
      >
        {prompt}
      </Box>
    </Stack>
  )
}
