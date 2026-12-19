<script lang="ts">
  import { NavigationMenu } from '@ark-ui/svelte/navigation-menu'
  import ChevronDownIcon from 'lucide-svelte/icons/chevron-down'
  import ChevronRightIcon from 'lucide-svelte/icons/chevron-right'
  import styles from 'styles/navigation-menu-nested.module.css'

  const categories = [
    {
      value: 'overlays',
      label: 'Overlays',
      links: [
        { href: '#dialog', title: 'Dialog' },
        { href: '#popover', title: 'Popover' },
        { href: '#tooltip', title: 'Tooltip' },
      ],
    },
    {
      value: 'forms',
      label: 'Forms',
      links: [
        { href: '#checkbox', title: 'Checkbox' },
        { href: '#number-input', title: 'Number Input' },
        { href: '#select', title: 'Select' },
      ],
    },
    {
      value: 'navigation',
      label: 'Navigation',
      links: [
        { href: '#menu', title: 'Menu' },
        { href: '#steps', title: 'Steps' },
        { href: '#tabs', title: 'Tabs' },
      ],
    },
  ]

  let category = $state('overlays')
</script>

<div class={styles.Frame}>
  <NavigationMenu.Root
    class={styles.Root}
    positioning={{ gutter: 10 }}
    onValueChange={(details) => {
      if (details.value === 'components') category = 'overlays'
    }}
  >
    <NavigationMenu.List class={styles.List}>
      <NavigationMenu.Item class={styles.Item} value="components">
        <NavigationMenu.Trigger class={styles.Trigger}>
          Components
          <span class={styles.TriggerIcon}>
            <ChevronDownIcon />
          </span>
        </NavigationMenu.Trigger>
        <NavigationMenu.Content class={styles.Content}>
          <NavigationMenu.Root class={styles.SubRoot} orientation="vertical" bind:value={category} disablePointerLeaveClose>
            <NavigationMenu.List class={styles.SubList}>
              {#each categories as item (item.value)}
                <NavigationMenu.Item value={item.value}>
                  <NavigationMenu.Trigger class={styles.SubTrigger}>
                    {item.label}
                    <ChevronRightIcon />
                  </NavigationMenu.Trigger>
                  <NavigationMenu.Content class={styles.SubContent}>
                    {#each item.links as link (link.href)}
                      <NavigationMenu.Link class={styles.SubLink} href={link.href}>{link.title}</NavigationMenu.Link>
                    {/each}
                  </NavigationMenu.Content>
                </NavigationMenu.Item>
              {/each}
            </NavigationMenu.List>
          </NavigationMenu.Root>
        </NavigationMenu.Content>
      </NavigationMenu.Item>

      <NavigationMenu.Item class={styles.Item} value="docs">
        <NavigationMenu.Link class={styles.Link} href="#docs">Documentation</NavigationMenu.Link>
      </NavigationMenu.Item>

      <NavigationMenu.Indicator class={styles.Indicator}>
        <NavigationMenu.Arrow class={styles.Arrow} />
      </NavigationMenu.Indicator>
    </NavigationMenu.List>

    <NavigationMenu.ViewportPositioner class={styles.ViewportPositioner} align="start">
      <NavigationMenu.Viewport class={styles.Viewport} />
    </NavigationMenu.ViewportPositioner>
  </NavigationMenu.Root>
</div>
