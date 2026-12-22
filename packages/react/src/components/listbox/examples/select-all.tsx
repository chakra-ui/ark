import { Listbox, createListCollection } from '@ark-ui/react/listbox'
import { CheckIcon, MinusIcon } from 'lucide-react'
import styles from 'styles/listbox.module.css'

const columns = createListCollection({
  items: [
    { label: 'Name', value: 'name' },
    { label: 'Email', value: 'email' },
    { label: 'Role', value: 'role' },
    { label: 'Team', value: 'team' },
    { label: 'Last active', value: 'last-active' },
    { label: 'Joined', value: 'joined' },
  ],
})

export const SelectAll = () => {
  return (
    <Listbox.Root
      className={styles.Root}
      collection={columns}
      defaultValue={['name', 'email', 'role']}
      selectionMode="multiple"
    >
      <Listbox.Label className={styles.Label}>Visible columns</Listbox.Label>
      <Listbox.Content className={styles.Content}>
        <Listbox.List className={styles.List}>
          <Listbox.SelectAll className={styles.SelectAll}>
            <span className={styles.SelectAllCheck}>
              <CheckIcon className={styles.CheckMark} />
              <MinusIcon className={styles.MixedMark} />
            </span>
            All columns
            <Listbox.Context>
              {(listbox) => (
                <span className={styles.SelectAllCount}>
                  {listbox.value.length} of {columns.size}
                </span>
              )}
            </Listbox.Context>
          </Listbox.SelectAll>
          {columns.items.map((item) => (
            <Listbox.Item className={styles.Item} key={item.value} item={item}>
              <Listbox.ItemText className={styles.ItemText}>{item.label}</Listbox.ItemText>
              <Listbox.ItemIndicator className={styles.ItemIndicator}>
                <CheckIcon />
              </Listbox.ItemIndicator>
            </Listbox.Item>
          ))}
        </Listbox.List>
      </Listbox.Content>
    </Listbox.Root>
  )
}
