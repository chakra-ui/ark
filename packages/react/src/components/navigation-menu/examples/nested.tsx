import { NavigationMenu } from '@ark-ui/react/navigation-menu'
import { ChevronDownIcon, ChevronRightIcon } from 'lucide-react'
import { useState } from 'react'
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
  const [category, setCategory] = useState('overlays')

  return (
    <div className={styles.Frame}>
      <NavigationMenu.Root
        className={styles.Root}
        positioning={{ gutter: 10 }}
        onValueChange={(details) => {
          if (details.value === 'components') setCategory('overlays')
        }}
      >
        <NavigationMenu.List className={styles.List}>
          <NavigationMenu.Item className={styles.Item} value="components">
            <NavigationMenu.Trigger className={styles.Trigger}>
              Components
              <span className={styles.TriggerIcon}>
                <ChevronDownIcon />
              </span>
            </NavigationMenu.Trigger>
            <NavigationMenu.Content className={styles.Content}>
              <NavigationMenu.Root
                className={styles.SubRoot}
                orientation="vertical"
                value={category}
                onValueChange={(details) => setCategory(details.value)}
                disablePointerLeaveClose
              >
                <NavigationMenu.List className={styles.SubList}>
                  {categories.map((category) => (
                    <NavigationMenu.Item key={category.value} value={category.value}>
                      <NavigationMenu.Trigger className={styles.SubTrigger}>
                        {category.label}
                        <ChevronRightIcon />
                      </NavigationMenu.Trigger>
                      <NavigationMenu.Content className={styles.SubContent}>
                        {category.links.map((link) => (
                          <NavigationMenu.Link key={link.href} className={styles.SubLink} href={link.href}>
                            {link.title}
                          </NavigationMenu.Link>
                        ))}
                      </NavigationMenu.Content>
                    </NavigationMenu.Item>
                  ))}
                </NavigationMenu.List>
              </NavigationMenu.Root>
            </NavigationMenu.Content>
          </NavigationMenu.Item>

          <NavigationMenu.Item className={styles.Item} value="docs">
            <NavigationMenu.Link className={styles.Link} href="#docs">
              Documentation
            </NavigationMenu.Link>
          </NavigationMenu.Item>

          <NavigationMenu.Indicator className={styles.Indicator}>
            <NavigationMenu.Arrow className={styles.Arrow} />
          </NavigationMenu.Indicator>
        </NavigationMenu.List>

        <NavigationMenu.ViewportPositioner className={styles.ViewportPositioner} align="start">
          <NavigationMenu.Viewport className={styles.Viewport} />
        </NavigationMenu.ViewportPositioner>
      </NavigationMenu.Root>
    </div>
  )
}
