import { Toolbar } from '../index.tsx'

export const ComponentUnderTest = (props: Toolbar.RootProps) => (
  <Toolbar.Root aria-label="Formatting" {...props}>
    <Toolbar.Group value="style" aria-label="Text style">
      <Toolbar.Item value="bold">Bold</Toolbar.Item>
      <Toolbar.Item value="italic" disabled>
        Italic
      </Toolbar.Item>
    </Toolbar.Group>
    <Toolbar.Separator />
    <Toolbar.Input value="size" aria-label="Font size" />
    <Toolbar.Link value="help" href="#help">
      Help
    </Toolbar.Link>
  </Toolbar.Root>
)
