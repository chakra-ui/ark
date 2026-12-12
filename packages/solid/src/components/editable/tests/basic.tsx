import { Editable } from '@ark-ui/solid/editable'
import { Field } from '@ark-ui/solid/field'
import { Show, createSignal, omit } from 'solid-js'

export interface ComponentUnderTestProps extends Omit<Editable.RootProps, 'getValueText'> {
  initialValue?: string
}

export const ComponentUnderTest = (props: ComponentUnderTestProps) => {
  const rootProps = omit(props, 'initialValue')
  const [value, setValue] = createSignal(props.initialValue ?? '')
  let controlRef: HTMLDivElement | undefined

  return (
    <Editable.Root
      getValueText={() => value()}
      onCommit={(details) => setValue(details.text)}
      onInteractOutside={(details) => {
        if (details.target instanceof Node && controlRef?.contains(details.target)) details.preventDefault()
      }}
      {...rootProps}
    >
      <Editable.Input aria-label="Label" placeholder="Placeholder" />
      <Editable.Preview>{value() || 'Placeholder'}</Editable.Preview>
      <Editable.Context>
        {(editable) => (
          <div ref={controlRef}>
            <Show
              when={editable().editing}
              fallback={
                <button type="button" onClick={() => editable().edit()}>
                  Edit
                </button>
              }
            >
              <button type="button" onClick={() => editable().commit()}>
                Save
              </button>
              <button type="button" onClick={() => editable().cancel()}>
                Cancel
              </button>
            </Show>
          </div>
        )}
      </Editable.Context>
    </Editable.Root>
  )
}

export const EditableWithField = (props: Field.RootProps) => (
  <Field.Root {...props}>
    <Field.Label>Label</Field.Label>
    <Editable.Root activationMode="dblclick" getValueText={() => ''}>
      <Editable.Input placeholder="Placeholder" />
      <Editable.Preview>Placeholder</Editable.Preview>
    </Editable.Root>
    <Field.HelperText>Additional Info</Field.HelperText>
    <Field.ErrorText>Error Info</Field.ErrorText>
  </Field.Root>
)
