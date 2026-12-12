import { TagsInput } from '@ark-ui/solid/tags-input'
import { XIcon } from 'lucide-solid'
import { For } from 'solid-js'
import styles from 'styles/tags-input.module.css'

export const NormalizeValue = () => (
  <TagsInput.Root class={styles.Root} normalizeValue={(value) => value.trim().toLowerCase()}>
    <TagsInput.Context>
      {(api) => (
        <>
          <TagsInput.Label class={styles.Label}>Email Addresses</TagsInput.Label>
          <TagsInput.Control class={styles.Control}>
            <For each={api().value} keyed={false}>
              {(value, index) => (
                <TagsInput.Item index={index} value={value()} class={styles.Item}>
                  <TagsInput.ItemPreview class={styles.ItemPreview}>
                    <TagsInput.ItemText class={styles.ItemText}>{value()}</TagsInput.ItemText>
                    <TagsInput.ItemRemoveTrigger class={styles.ItemRemoveTrigger}>
                      <XIcon />
                    </TagsInput.ItemRemoveTrigger>
                  </TagsInput.ItemPreview>
                  <TagsInput.ItemInput class={styles.ItemInput} />
                </TagsInput.Item>
              )}
            </For>
            <TagsInput.Input placeholder="Add email" class={styles.Input} />
            <TagsInput.ClearTrigger class={styles.ClearTrigger}>
              <XIcon />
            </TagsInput.ClearTrigger>
          </TagsInput.Control>
        </>
      )}
    </TagsInput.Context>
    <TagsInput.HiddenInput />
  </TagsInput.Root>
)
