import { Editable } from '@ark-ui/react/editable'
import { useState } from 'react'

export const ControlledComponentUnderTest = () => {
  const [value, setValue] = useState('React')
  const [editingValue, setEditingValue] = useState<string | null>(null)

  return (
    <>
      <Editable.Root
        getValueText={() => value}
        onCommit={(details) => setValue(details.text)}
        editingValue={editingValue}
        onEditingValueChange={(details) => setEditingValue(details.editingValue)}
      >
        <Editable.Input aria-label="Label" />
        <Editable.Preview>{value}</Editable.Preview>
      </Editable.Root>
      <output data-testid="editing">{String(editingValue)}</output>
      <button type="button" onClick={() => setEditingValue('')}>
        Start
      </button>
    </>
  )
}
