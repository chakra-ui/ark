<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'
  import { Menubar } from '@ark-ui/svelte/menubar'
  import { Portal } from '@ark-ui/svelte/portal'
  import { CheckIcon } from 'lucide-svelte'
  import menu from 'styles/menu.module.css'
  import styles from 'styles/menubar.module.css'

  const zoomLevels = ['75', '100', '125']

  let ruler = $state(true)
  let wrap = $state(true)
  let zoom = $state('100')
</script>

<div class={styles.Editor}>
  <Menubar.Root class={styles.Root}>
    <Menu.Root>
      <Menu.Trigger class={styles.Trigger}>File</Menu.Trigger>
      <Portal>
        <Menu.Positioner class={menu.Positioner}>
          <Menu.Content class={menu.Content}>
            <Menu.List class={menu.List}>
              <Menu.Item class={menu.Item} value="new">
                New
                <span class={styles.Shortcut}>⌘N</span>
              </Menu.Item>
              <Menu.Item class={menu.Item} value="save">
                Save
                <span class={styles.Shortcut}>⌘S</span>
              </Menu.Item>
            </Menu.List>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>

    <Menu.Root>
      <Menu.Trigger class={styles.Trigger}>View</Menu.Trigger>
      <Portal>
        <Menu.Positioner class={menu.Positioner}>
          <Menu.Content class={menu.Content}>
            <Menu.List class={menu.List}>
              <Menu.CheckboxItem class="{menu.CheckboxItem} {styles.OptionItem}" value="ruler" bind:checked={ruler}>
                <Menu.ItemIndicator class={menu.ItemIndicator}>
                  <CheckIcon />
                </Menu.ItemIndicator>
                <Menu.ItemText class={menu.ItemText}>Show ruler</Menu.ItemText>
                <span class={styles.Shortcut}>⌘⇧R</span>
              </Menu.CheckboxItem>
              <Menu.CheckboxItem class="{menu.CheckboxItem} {styles.OptionItem}" value="wrap" bind:checked={wrap}>
                <Menu.ItemIndicator class={menu.ItemIndicator}>
                  <CheckIcon />
                </Menu.ItemIndicator>
                <Menu.ItemText class={menu.ItemText}>Word wrap</Menu.ItemText>
                <span class={styles.Shortcut}>⌥Z</span>
              </Menu.CheckboxItem>
              <Menu.Separator class={menu.Separator} />
              <Menu.RadioItemGroup class={menu.ItemGroup} bind:value={zoom}>
                <Menu.ItemGroupLabel class={menu.ItemGroupLabel}>Zoom</Menu.ItemGroupLabel>
                {#each zoomLevels as level (level)}
                  <Menu.RadioItem class="{menu.RadioItem} {styles.OptionItem}" value={level}>
                    <Menu.ItemIndicator class={menu.ItemIndicator}>
                      <CheckIcon />
                    </Menu.ItemIndicator>
                    <Menu.ItemText class={menu.ItemText}>{level}%</Menu.ItemText>
                  </Menu.RadioItem>
                {/each}
              </Menu.RadioItemGroup>
            </Menu.List>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  </Menubar.Root>

  <div class={styles.Document}>
    {#if ruler}
      <div class={styles.Ruler}></div>
    {/if}
    <p class={styles.Page} data-nowrap={wrap ? undefined : ''} data-zoom={zoom}>
      The launch checklist covers pricing, docs, the changelog, and the support rota for the first week after release.
    </p>
  </div>
</div>
