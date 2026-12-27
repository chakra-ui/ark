import { Popover } from '../../popover/index.ts'
import { ToggleGroup } from '../../toggle-group/index.ts'
import { Toolbar } from '../index.ts'

export const ToolbarToggleGroup = (props: Toolbar.RootProps) => (
  <Toolbar.Root aria-label="Formatting" {...props}>
    <ToggleGroup.Root multiple>
      <ToggleGroup.Item value="bold">Bold</ToggleGroup.Item>
      <ToggleGroup.Item value="italic">Italic</ToggleGroup.Item>
    </ToggleGroup.Root>
    <ToggleGroup.Root rovingFocus={false}>
      <Toolbar.Item value="align-left" render={<ToggleGroup.Item value="left">Left</ToggleGroup.Item>} />
    </ToggleGroup.Root>
    <Popover.Root>
      <Toolbar.Item value="more" render={<Popover.Trigger>More</Popover.Trigger>} />
      <Popover.Positioner>
        <Popover.Content>
          <ToggleGroup.Root>
            <ToggleGroup.Item value="red">Red</ToggleGroup.Item>
            <ToggleGroup.Item value="blue">Blue</ToggleGroup.Item>
          </ToggleGroup.Root>
        </Popover.Content>
      </Popover.Positioner>
    </Popover.Root>
  </Toolbar.Root>
)
