import { createElement, File, Folder } from 'lucide'

import '@ark-ui/web/menu'

import styles from 'styles/menu.module.css'

const files = [
  { id: 'src', name: 'src', type: 'folder' },
  { id: 'readme', name: 'README.md', type: 'file' },
  { id: 'package', name: 'package.json', type: 'file' },
]

const icon = (type: string) => createElement(type === 'folder' ? Folder : File, { 'aria-hidden': 'true' }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-menu>
      <div class="${styles.FileGrid}">
        ${files
          .map(
            (file) =>
              /* html */ `<ark-menu-context-trigger value="${file.id}" class="${styles.FileItem}">${icon(file.type)}${file.name}</ark-menu-context-trigger>`,
          )
          .join('')}
      </div>
      <ark-menu-positioner class="${styles.Positioner}">
        <ark-menu-content class="${styles.Content}">
          <ark-menu-list class="${styles.List}">
            <ark-menu-item-group name="file">
              <ark-menu-item-group-label class="${styles.ItemGroupLabel}"></ark-menu-item-group-label>
              <ark-menu-item class="${styles.Item}" value="open">Open</ark-menu-item>
              <ark-menu-item class="${styles.Item}" value="rename">Rename</ark-menu-item>
              <ark-menu-item class="${styles.Item}" value="delete">Delete</ark-menu-item>
            </ark-menu-item-group>
          </ark-menu-list>
        </ark-menu-content>
      </ark-menu-positioner>
    </ark-menu>`

  root.querySelector('ark-menu')!.addEventListener('triggervaluechange', (event) => {
    root.querySelector('ark-menu-item-group-label')!.textContent =
      files.find((file) => file.id === event.detail.value)?.name ?? ''
  })
}
