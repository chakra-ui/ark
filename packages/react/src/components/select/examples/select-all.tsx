import { Portal } from '@ark-ui/react/portal'
import { Select, createListCollection } from '@ark-ui/react/select'
import { CheckIcon, ChevronsUpDownIcon, MinusIcon } from 'lucide-react'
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
    <Select.Root
      className={styles.Root}
      collection={regions}
      defaultValue={['us-east-1']}
      closeOnSelect={false}
      multiple
    >
      <Select.Label className={styles.Label}>Deploy to</Select.Label>
      <Select.Control className={styles.Control}>
        <Select.Trigger className={styles.Trigger}>
          <Select.Context>
            {(select) => (
              <span className={styles.ValueText}>
                {select.value.length === regions.size
                  ? 'All regions'
                  : `${select.value.length} region${select.value.length === 1 ? '' : 's'}`}
              </span>
            )}
          </Select.Context>
          <Select.Indicator className={styles.Indicator}>
            <ChevronsUpDownIcon />
          </Select.Indicator>
        </Select.Trigger>
      </Select.Control>
      <Portal>
        <Select.Positioner className={styles.Positioner}>
          <Select.Content className={styles.Content}>
            <Select.List className={styles.List}>
              <Select.SelectAll className={styles.SelectAll}>
                <span className={styles.SelectAllCheck}>
                  <CheckIcon className={styles.CheckMark} />
                  <MinusIcon className={styles.MixedMark} />
                </span>
                All regions
                <Select.Context>
                  {(select) => (
                    <span className={styles.SelectAllCount}>
                      {select.value.length} of {regions.size}
                    </span>
                  )}
                </Select.Context>
              </Select.SelectAll>
              {regions.items.map((item) => (
                <Select.Item className={styles.Item} key={item.value} item={item}>
                  <Select.ItemText className={styles.ItemText}>{item.label}</Select.ItemText>
                  <Select.ItemIndicator className={styles.ItemIndicator}>✓</Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Content>
        </Select.Positioner>
      </Portal>
      <Select.HiddenSelect />
    </Select.Root>
  )
}
