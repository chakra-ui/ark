import { Frame, type FrameProps } from '@ark-ui/solid/frame'

export const ComponentUnderTest = (props: FrameProps) => (
  <Frame {...props}>
    <p>Inside the frame</p>
  </Frame>
)
