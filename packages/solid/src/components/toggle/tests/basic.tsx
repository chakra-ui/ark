import { Toggle } from '@ark-ui/solid/toggle'

export const ComponentUnderTest = (props: Toggle.RootProps) => (
  <Toggle.Root aria-label="Bold" {...props}>
    <Toggle.Indicator fallback="Off">On</Toggle.Indicator>
  </Toggle.Root>
)
