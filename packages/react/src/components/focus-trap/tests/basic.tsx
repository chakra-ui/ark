import { FocusTrap, type FocusTrapProps } from '@ark-ui/react/focus-trap'

export const ComponentUnderTest = (props: FocusTrapProps) => (
  <>
    <button type="button">Outside</button>
    <FocusTrap {...props}>
      <button type="button">Inside</button>
      <button type="button">Last inside</button>
    </FocusTrap>
  </>
)
