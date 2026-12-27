import { Popover } from '../../popover/index.tsx'
import { ToggleGroup } from '../../toggle-group/index.tsx'
import { Toolbar } from '../index.tsx'

export const ToolbarToggleGroup = (props: Toolbar.RootProps) => (
  <Toolbar.Root aria-label="Formatting" {...props}>
    <ToggleGroup.Root multiple>
      <ToggleGroup.Item value="bold">Bold</ToggleGroup.Item>
      <ToggleGroup.Item value="italic">Italic</ToggleGroup.Item>
    </ToggleGroup.Root>
    <ToggleGroup.Root rovingFocus={false}>
      <Toolbar.Item
        value="align-left"
        render={(props) => (
          <ToggleGroup.Item {...props()} value="left">
            Left
          </ToggleGroup.Item>
        )}
      />
    </ToggleGroup.Root>
    <Popover.Root>
      <Toolbar.Item value="more" render={(props) => <Popover.Trigger {...props()}>More</Popover.Trigger>} />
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
