import { createElement, Upload, CircleAlert, CircleCheck, X, File } from 'lucide'

import type { FileError } from '@zag-js/file-upload'

import styles from 'styles/file-upload.module.css'

import '@ark-ui/web/file-upload'

interface TrackSectionsOptions {
  messages?: Record<string, string>
  tag?: string
}

function trackSections(host: HTMLElement, { messages = {}, tag = 'div' }: TrackSectionsOptions = {}) {
  const el = host.querySelector('ark-file-upload')!
  el.addEventListener('filechange', (event) => {
    const { acceptedFiles, rejectedFiles } = event.detail
    // Items are stamped on the render that follows the event
    queueMicrotask(() => {
      host.querySelector<HTMLElement>('[data-section="accepted"]')!.hidden = acceptedFiles.length === 0
      host.querySelector<HTMLElement>('[data-section="rejected"]')!.hidden = rejectedFiles.length === 0
      const nodes = host.querySelectorAll('[data-section="rejected"] ark-file-upload-item[data-rendered]')
      nodes.forEach((node, index) => {
        node.querySelector(`.${styles.ErrorList}`)!.innerHTML = (rejectedFiles[index]?.errors ?? [])
          .map((error) => `<${tag} class="${styles.ErrorItem}">${messages[error] ?? error}</${tag}>`)
          .join('')
      })
    })
  })
  return host
}

const fragment = (html: string) => {
  const host = document.createElement('div')
  host.innerHTML = html
  return host
}

const errorMessages: Record<FileError, string> = {
  TOO_MANY_FILES: 'Too many files selected (max 3 allowed)',
  FILE_INVALID_TYPE: 'Invalid file type (only images and PDFs allowed)',
  FILE_TOO_LARGE: 'File too large (max 1MB)',
  FILE_TOO_SMALL: 'File too small (min 1KB)',
  FILE_INVALID: 'Invalid file',
  FILE_EXISTS: 'File already exists',
  TRANSFORM_FAILED: 'Could not process file',
}

export function mount(root: HTMLElement) {
  root.replaceChildren(
    trackSections(
      fragment(/* html */ `
      <ark-file-upload multiple max-files="3" max-file-size="${1024 * 1024}" min-file-size="1024" accept="image/*,application/pdf" class="${styles.Root}">
        <ark-file-upload-label class="${styles.Label}">Upload Documents</ark-file-upload-label>
        <ark-file-upload-dropzone class="${styles.Dropzone}">
          ${createElement(Upload, { 'aria-hidden': 'true', class: `${styles.DropzoneIcon}` }).outerHTML}
          <div class="${styles.DropzoneContent}">
            <span class="${styles.DropzoneTitle}">Drop files here</span>
            <span class="${styles.DropzoneDescription}">Images and PDFs, max 1MB each</span>
          </div>
        </ark-file-upload-dropzone>
        <div class="${styles.Section}" data-section="accepted" hidden>
          <div class="${styles.SectionTitle}" data-status="accepted">${createElement(CircleCheck, { 'aria-hidden': 'true', style: 'width: 0.875rem; height: 0.875rem; display: inline; margin-right: 0.25rem; vertical-align: middle' }).outerHTML}Accepted Files</div>
          <ark-file-upload-item-group class="${styles.ItemGroup}" type="accepted">
            <template>
              <ark-file-upload-item class="${styles.Item}">
                <ark-file-upload-item-preview type="image/*" class="${styles.ItemPreview}">
                  <ark-file-upload-item-preview-image><img class="${styles.ItemPreviewImage}" /></ark-file-upload-item-preview-image>
                </ark-file-upload-item-preview>
                <ark-file-upload-item-preview type="application/pdf" class="${styles.ItemPreview}">${createElement(File, { 'aria-hidden': 'true' }).outerHTML}</ark-file-upload-item-preview>
                <ark-file-upload-item-name class="${styles.ItemName}"></ark-file-upload-item-name>
                <ark-file-upload-item-size-text class="${styles.ItemSizeText}"></ark-file-upload-item-size-text>
                <ark-file-upload-item-remove-trigger><button class="${styles.ItemDeleteTrigger}">${createElement(X, { 'aria-hidden': 'true' }).outerHTML}</button></ark-file-upload-item-remove-trigger>
              </ark-file-upload-item>
            </template>
          </ark-file-upload-item-group>
        </div>
        <div class="${styles.Section}" data-section="rejected" hidden>
          <div class="${styles.SectionTitle}" data-status="rejected">${createElement(CircleAlert, { 'aria-hidden': 'true', style: 'width: 0.875rem; height: 0.875rem; display: inline; margin-right: 0.25rem; vertical-align: middle' }).outerHTML}Rejected Files</div>
          <ark-file-upload-item-group class="${styles.ItemGroup}" type="rejected">
            <template>
              <ark-file-upload-item class="${styles.Item}" data-rejected>
                <div class="${styles.ItemPreview}">${createElement(CircleAlert, { 'aria-hidden': 'true' }).outerHTML}</div>
                <ark-file-upload-item-name class="${styles.ItemName}"></ark-file-upload-item-name>
                <ark-file-upload-item-size-text class="${styles.ItemSizeText}"></ark-file-upload-item-size-text>
                <div class="${styles.ErrorList}"></div>
              </ark-file-upload-item>
            </template>
          </ark-file-upload-item-group>
        </div>
        <ark-file-upload-hidden-input></ark-file-upload-hidden-input>
      </ark-file-upload>`),
      { messages: errorMessages },
    ),
  )
}
