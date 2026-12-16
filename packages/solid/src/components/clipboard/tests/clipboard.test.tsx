import { Clipboard } from '@ark-ui/solid/clipboard'
import { render } from '@solidjs/testing-library'
import { ClipboardModel } from '@zag-js/testing/vitest'
import { CheckIcon, ClipboardCopyIcon } from 'lucide-solid'

const ComponentUnderTest = () => (
  <Clipboard.Root value="https://ark-ui.com">
    <Clipboard.Label>Copy this link</Clipboard.Label>
    <Clipboard.Control>
      <Clipboard.Input />
      <Clipboard.Trigger>
        <Clipboard.Indicator copied={<CheckIcon />}>
          <ClipboardCopyIcon />
        </Clipboard.Indicator>
      </Clipboard.Trigger>
    </Clipboard.Control>
  </Clipboard.Root>
)

describe('Clipboard', () => {
  it('should copy the value into the clipboard', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const clipboard = new ClipboardModel({ element: container })

    await clipboard.clickTrigger()
    await clipboard.seeIsCopied()
    expect(await navigator.clipboard.readText()).toBe('https://ark-ui.com')
  })
})
