import { Editable } from '@ark-ui/react/editable'
import { Field } from '@ark-ui/react/field'
import { useRef, useState } from 'react'

export interface ComponentUnderTestProps extends Omit<Editable.RootProps, 'getValueText'> {
  initialValue?: string
}

export const ComponentUnderTest = (props: ComponentUnderTestProps) => {
  const { initialValue = '', ...rootProps } = props
  const [value, setValue] = useState(initialValue)
  const controlRef = useRef<HTMLDivElement>(null)

  return (
    <Editable.Root
      getValueText={() => value}
      onCommit={(details) => setValue(details.text)}
      onInteractOutside={(details) => {
        if (details.target instanceof Node && controlRef.current?.contains(details.target)) details.preventDefault()
      }}
      {...rootProps}
    >
      <Editable.Input aria-label="Label" placeholder="Placeholder" />
      <Editable.Preview>{value || 'Placeholder'}</Editable.Preview>
      <Editable.Context>
        {(editable) => (
          <div ref={controlRef}>
            {editable.editing ? (
              <>
                <button type="button" onClick={() => editable.commit()}>
                  Save
                </button>
                <button type="button" onClick={() => editable.cancel()}>
                  Cancel
                </button>
              </>
            ) : (
              <button type="button" onClick={() => editable.edit()}>
                Edit
              </button>
            )}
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
