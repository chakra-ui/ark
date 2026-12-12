import { createElement, Upload, X, File } from 'lucide'

import '@ark-ui/web/file-upload'
import '@ark-ui/web/field'

import field from 'styles/field.module.css'

import styles from 'styles/file-upload.module.css'

const icon = (node: typeof X, attrs: Record<string, string> = {}) =>
  createElement(node, { 'aria-hidden': 'true', ...attrs }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-field class="${field.Root}">
    <ark-file-upload multiple max-files="5" class="${styles.Root}">
      <ark-file-upload-label class="${styles.Label}">Attachments</ark-file-upload-label>
      <ark-file-upload-dropzone class="${styles.Dropzone}">
        ${icon(Upload, { class: styles.DropzoneIcon })}
        <div class="${styles.DropzoneContent}">
          <span class="${styles.DropzoneTitle}">Drop files here</span>
          <span class="${styles.DropzoneDescription}">or click to browse</span>
        </div>
      </ark-file-upload-dropzone>
      <ark-file-upload-item-group class="${styles.ItemGroup}">
        <template>
          <ark-file-upload-item class="${styles.Item}">
            <ark-file-upload-item-preview type="image/*" class="${styles.ItemPreview}">
              <ark-file-upload-item-preview-image><img class="${styles.ItemPreviewImage}" /></ark-file-upload-item-preview-image>
            </ark-file-upload-item-preview>
            <ark-file-upload-item-preview type=".*" class="${styles.ItemPreview}">${icon(File)}</ark-file-upload-item-preview>
            <ark-file-upload-item-name class="${styles.ItemName}"></ark-file-upload-item-name>
            <ark-file-upload-item-size-text class="${styles.ItemSizeText}"></ark-file-upload-item-size-text>
            <ark-file-upload-item-remove-trigger><button class="${styles.ItemDeleteTrigger}">${icon(X)}</button></ark-file-upload-item-remove-trigger>
          </ark-file-upload-item>
        </template>
      </ark-file-upload-item-group>
      <ark-file-upload-hidden-input></ark-file-upload-hidden-input>
    </ark-file-upload>
    <ark-field-helper-text class="${field.HelperText}">Upload up to 5 files</ark-field-helper-text>
    <ark-field-error-text class="${field.ErrorText}">Please upload at least one file</ark-field-error-text>
  </ark-field>`
}
