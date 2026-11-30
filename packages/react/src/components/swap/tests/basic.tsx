import { Swap } from '@ark-ui/react/swap'

export const ComponentUnderTest = (props: Swap.RootProps) => (
  <Swap.Root {...props}>
    <Swap.Indicator type="on">On</Swap.Indicator>
    <Swap.Indicator type="off">Off</Swap.Indicator>
  </Swap.Root>
)
