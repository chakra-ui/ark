import { NavigationMenu } from '@ark-ui/solid/navigation-menu'
import { ChevronDownIcon, ChevronRightIcon } from 'lucide-solid'
import { For, createSignal } from 'solid-js'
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

export const Nested = () => {
  const [category, setCategory] = createSignal('overlays')

  return (
    <div class={styles.Frame}>
      <NavigationMenu.Root
        class={styles.Root}
        positioning={{ gutter: 10 }}
        onValueChange={(details) => {
          if (details.value === 'components') setCategory('overlays')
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
              <NavigationMenu.Root
                class={styles.SubRoot}
                orientation="vertical"
                value={category()}
                onValueChange={(details) => setCategory(details.value)}
                disablePointerLeaveClose
              >
                <NavigationMenu.List class={styles.SubList}>
                  <For each={categories}>
                    {(category) => (
                      <NavigationMenu.Item value={category.value}>
                        <NavigationMenu.Trigger class={styles.SubTrigger}>
                          {category.label}
                          <ChevronRightIcon />
                        </NavigationMenu.Trigger>
                        <NavigationMenu.Content class={styles.SubContent}>
                          <For each={category.links}>
                            {(link) => (
                              <NavigationMenu.Link class={styles.SubLink} href={link.href}>
                                {link.title}
                              </NavigationMenu.Link>
                            )}
                          </For>
                        </NavigationMenu.Content>
                      </NavigationMenu.Item>
                    )}
                  </For>
                </NavigationMenu.List>
              </NavigationMenu.Root>
            </NavigationMenu.Content>
          </NavigationMenu.Item>

          <NavigationMenu.Item class={styles.Item} value="docs">
            <NavigationMenu.Link class={styles.Link} href="#docs">
              Documentation
            </NavigationMenu.Link>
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
  )
}
