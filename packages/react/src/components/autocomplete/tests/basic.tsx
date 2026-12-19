import { Autocomplete, useListCollection } from '@ark-ui/react/autocomplete'

const items = ['React', 'Solid', 'Svelte', 'Vue']

export const ComponentUnderTest = (props: Omit<Autocomplete.RootProps<string>, 'collection'>) => {
  const { onValueChange, ...rest } = props
  const { collection, filter } = useListCollection({
    initialItems: items,
    filter: (text, query) => text.toLowerCase().includes(query.toLowerCase()),
  })

  return (
    <Autocomplete.Root
      collection={collection}
      {...rest}
      onValueChange={(details) => {
        filter(details.value)
        onValueChange?.(details)
      }}
    >
      <Autocomplete.Label>Framework</Autocomplete.Label>
      <Autocomplete.Control>
        <Autocomplete.Input />
        <Autocomplete.Trigger>Open</Autocomplete.Trigger>
        <Autocomplete.ClearTrigger>Clear</Autocomplete.ClearTrigger>
      </Autocomplete.Control>
      <Autocomplete.Positioner>
        <Autocomplete.Content>
          <Autocomplete.Empty>No results</Autocomplete.Empty>
          <Autocomplete.List>
            {collection.items.map((item) => (
              <Autocomplete.Item key={item} item={item}>
                <Autocomplete.ItemText>{item}</Autocomplete.ItemText>
              </Autocomplete.Item>
            ))}
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete.Positioner>
    </Autocomplete.Root>
  )
}
