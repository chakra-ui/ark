'use client'
import { Clipboard } from '@ark-ui/react/clipboard'
import { CheckIcon, CopyIcon } from 'lucide-react'
import { IconButton } from '~/components/ui/icon-button'

interface Props {
  content: string
}

export const CopyToClipboardButton = (props: Props) => (
  <Clipboard.Root value={props.content} timeout={1000}>
    <Clipboard.Trigger asChild>
      <IconButton
        variant="ghost"
        size="sm"
        aria-label="Copy code to clipboard"
        display={{ base: 'none', lg: 'inline-flex' }}
        color="gray.dark.12"
        _hover={{ bg: 'gray.dark.a3' }}
      >
        <Clipboard.Indicator copied={<CheckIcon />}>
          <CopyIcon />
        </Clipboard.Indicator>
      </IconButton>
    </Clipboard.Trigger>
  </Clipboard.Root>
)
