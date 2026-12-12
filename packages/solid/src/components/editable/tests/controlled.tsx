import { Editable } from '@ark-ui/solid/editable'
import { createSignal } from 'solid-js'

export const ControlledComponentUnderTest = () => {
  const [value, setValue] = createSignal('React')
  const [editingValue, setEditingValue] = createSignal<string | null>(null)

  return (
    <>
      <Editable.Root
        getValueText={() => value()}
        onCommit={(details) => setValue(details.text)}
        editingValue={editingValue()}
        onEditingValueChange={(details) => setEditingValue(details.editingValue)}
      >
        <Editable.Input aria-label="Label" />
        <Editable.Preview>{value()}</Editable.Preview>
      </Editable.Root>
      <output data-testid="editing">{String(editingValue())}</output>
      <button type="button" onClick={() => setEditingValue('')}>
        Start
      </button>
    </>
  )
}
