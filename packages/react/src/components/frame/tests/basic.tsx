import { Frame, type FrameProps } from '@ark-ui/react/frame'

export const ComponentUnderTest = (props: FrameProps) => (
  <Frame {...props}>
    <p>Inside the frame</p>
  </Frame>
)
