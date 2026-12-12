'use client'
import { useRef, useState } from 'react'
import { HStack, Stack } from 'styled-system/jsx'
import { Button } from '~/components/ui/button'
import { Editable } from '~/components/ui/editable'
import { FormLabel } from '~/components/ui/form-label'

export const Demo = (props: Partial<Editable.RootProps>) => {
  const [value, setValue] = useState('Double click to edit')
  const controlRef = useRef<HTMLDivElement>(null)

  return (
    <Editable.Root
      activationMode="dblclick"
      getValueText={() => value}
      onCommit={(details) => setValue(details.text)}
      onInteractOutside={(details) => {
        if (details.target instanceof Node && controlRef.current?.contains(details.target)) details.preventDefault()
      }}
      {...props}
    >
      <Stack gap="1.5" width="full">
        <FormLabel>Framework</FormLabel>
        <Editable.Input aria-label="Framework" placeholder="Your favorite Framework" />
        <Editable.Preview>{value || 'Your favorite Framework'}</Editable.Preview>
        <Editable.Context>
          {(api) => (
            <HStack gap="2" ref={controlRef}>
              {api.editing ? (
                <>
                  <Button variant="link" onClick={() => api.commit()}>
                    Save
                  </Button>
                  <Button variant="link" onClick={() => api.cancel()}>
                    Cancel
                  </Button>
                </>
              ) : (
                <Button variant="link" onClick={() => api.edit()}>
                  Edit
                </Button>
              )}
            </HStack>
          )}
        </Editable.Context>
      </Stack>
    </Editable.Root>
  )
}
