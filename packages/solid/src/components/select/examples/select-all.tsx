import { Select, createListCollection } from '@ark-ui/solid/select'
import { CheckIcon, ChevronsUpDownIcon, MinusIcon } from 'lucide-solid'
import { For } from 'solid-js'
import { Portal } from '@solidjs/web'
import styles from 'styles/select.module.css'

const regions = createListCollection({
  items: [
    { label: 'US East (Virginia)', value: 'us-east-1' },
    { label: 'US West (Oregon)', value: 'us-west-2' },
    { label: 'Europe (Frankfurt)', value: 'eu-central-1' },
    { label: 'Europe (Ireland)', value: 'eu-west-1' },
    { label: 'Asia Pacific (Tokyo)', value: 'ap-northeast-1' },
    { label: 'South America (São Paulo)', value: 'sa-east-1' },
  ],
})

export const SelectAll = () => {
  return (
    <Select.Root class={styles.Root} collection={regions} defaultValue={['us-east-1']} closeOnSelect={false} multiple>
      <Select.Label class={styles.Label}>Deploy to</Select.Label>
      <Select.Control class={styles.Control}>
        <Select.Trigger class={styles.Trigger}>
          <Select.Context>
            {(select) => (
              <span class={styles.ValueText}>
                {select().value.length === regions.size
                  ? 'All regions'
                  : `${select().value.length} region${select().value.length === 1 ? '' : 's'}`}
              </span>
            )}
          </Select.Context>
          <Select.Indicator class={styles.Indicator}>
            <ChevronsUpDownIcon />
          </Select.Indicator>
        </Select.Trigger>
      </Select.Control>
      <Portal>
        <Select.Positioner class={styles.Positioner}>
          <Select.Content class={styles.Content}>
            <Select.List class={styles.List}>
              <Select.SelectAll class={styles.SelectAll}>
                <span class={styles.SelectAllCheck}>
                  <CheckIcon class={styles.CheckMark} />
                  <MinusIcon class={styles.MixedMark} />
                </span>
                All regions
                <Select.Context>
                  {(select) => (
                    <span class={styles.SelectAllCount}>
                      {select().value.length} of {regions.size}
                    </span>
                  )}
                </Select.Context>
              </Select.SelectAll>
              <For each={regions.items} keyed={false}>
                {(item) => (
                  <Select.Item class={styles.Item} item={item()}>
                    <Select.ItemText class={styles.ItemText}>{item().label}</Select.ItemText>
                    <Select.ItemIndicator class={styles.ItemIndicator}>✓</Select.ItemIndicator>
                  </Select.Item>
                )}
              </For>
            </Select.List>
          </Select.Content>
        </Select.Positioner>
      </Portal>
      <Select.HiddenSelect />
    </Select.Root>
  )
}
