import { createElement, CircleAlert, File as FileIconNode, Upload, X } from 'lucide'

import '@ark-ui/web/file-upload'

import styles from 'styles/file-upload.module.css'

const MAX_NAME_LENGTH = 60

const validate = (file: File) => {
  const errors: string[] = []
  if (/[#%:*?"<>|]/.test(file.name)) errors.push('RESERVED_CHARACTER')
  if (file.name.length > MAX_NAME_LENGTH) errors.push('NAME_TOO_LONG')
  return errors.length > 0 ? errors : null
}

const messages: Record<string, string> = {
  RESERVED_CHARACTER: 'Rename it: names can’t contain # % : * ? " < > |',
  NAME_TOO_LONG: `Rename it: names can be up to ${MAX_NAME_LENGTH} characters`,
  FILE_EXISTS: 'This file is already in the list',
}

const icon = (node: typeof X, className?: string) =>
  createElement(node, { 'aria-hidden': 'true', ...(className ? { class: className } : {}) }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-file-upload multiple class="${styles.Root}">
    <ark-file-upload-label class="${styles.Label}">Upload to team drive</ark-file-upload-label>
    <ark-file-upload-dropzone class="${styles.Dropzone}">
      ${icon(Upload, styles.DropzoneIcon)}
      <div class="${styles.DropzoneContent}">
        <span class="${styles.DropzoneTitle}">Drop files here</span>
        <span class="${styles.DropzoneDescription}">Names must work on every teammate’s computer</span>
      </div>
    </ark-file-upload-dropzone>
    <ark-file-upload-item-group class="${styles.ItemGroup}" type="accepted">
      <template>
        <ark-file-upload-item class="${styles.Item}">
          <div class="${styles.ItemPreview}">${icon(FileIconNode)}</div>
          <ark-file-upload-item-name class="${styles.ItemName}"></ark-file-upload-item-name>
          <ark-file-upload-item-size-text class="${styles.ItemSizeText}"></ark-file-upload-item-size-text>
          <ark-file-upload-item-remove-trigger><button class="${styles.ItemDeleteTrigger}">${icon(X)}</button></ark-file-upload-item-remove-trigger>
        </ark-file-upload-item>
      </template>
    </ark-file-upload-item-group>
    <ark-file-upload-item-group class="${styles.ItemGroup}" type="rejected">
      <template>
        <ark-file-upload-item class="${styles.Item}" data-rejected>
          <div class="${styles.ItemPreview}">${icon(CircleAlert)}</div>
          <ark-file-upload-item-name class="${styles.ItemName}"></ark-file-upload-item-name>
          <div class="${styles.ErrorList}"></div>
        </ark-file-upload-item>
      </template>
    </ark-file-upload-item-group>
    <ark-file-upload-hidden-input></ark-file-upload-hidden-input>
  </ark-file-upload>`

  const upload = root.querySelector('ark-file-upload')!
  upload.validate = validate

  upload.addEventListener('filechange', (event) => {
    const { rejectedFiles } = event.detail
    queueMicrotask(() => {
      const items = root.querySelectorAll(
        'ark-file-upload-item-group[type="rejected"] ark-file-upload-item[data-rendered]',
      )
      items.forEach((item, index) => {
        item.querySelector(`.${styles.ErrorList}`)!.innerHTML = (rejectedFiles[index]?.errors ?? [])
          .map((error) => `<span class="${styles.ErrorItem}">${messages[error] ?? error}</span>`)
          .join('')
      })
    })
  })
}
