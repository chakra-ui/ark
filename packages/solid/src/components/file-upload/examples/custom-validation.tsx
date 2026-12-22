import { FileUpload, type FileUploadFileError } from '@ark-ui/solid/file-upload'
import { CircleAlertIcon, FileIcon, UploadIcon, XIcon } from 'lucide-solid'
import { For } from 'solid-js'
import styles from 'styles/file-upload.module.css'

const MAX_NAME_LENGTH = 60

const validate = (file: File): FileUploadFileError[] | null => {
  const errors: FileUploadFileError[] = []
  if (/[#%:*?"<>|]/.test(file.name)) errors.push('RESERVED_CHARACTER')
  if (file.name.length > MAX_NAME_LENGTH) errors.push('NAME_TOO_LONG')
  return errors.length > 0 ? errors : null
}

const messages: Record<string, string> = {
  RESERVED_CHARACTER: 'Rename it: names can’t contain # % : * ? " < > |',
  NAME_TOO_LONG: `Rename it: names can be up to ${MAX_NAME_LENGTH} characters`,
  FILE_EXISTS: 'This file is already in the list',
}

export const CustomValidation = () => (
  <FileUpload.Root multiple validate={validate} class={styles.Root}>
    <FileUpload.Label class={styles.Label}>Upload to team drive</FileUpload.Label>
    <FileUpload.Dropzone class={styles.Dropzone}>
      <UploadIcon class={styles.DropzoneIcon} />
      <div class={styles.DropzoneContent}>
        <span class={styles.DropzoneTitle}>Drop files here</span>
        <span class={styles.DropzoneDescription}>Names must work on every teammate’s computer</span>
      </div>
    </FileUpload.Dropzone>

    <FileUpload.Context>
      {(fileUpload) => (
        <>
          <FileUpload.ItemGroup type="accepted" class={styles.ItemGroup}>
            <For each={fileUpload().acceptedFiles}>
              {(file) => (
                <FileUpload.Item file={file} class={styles.Item}>
                  <div class={styles.ItemPreview}>
                    <FileIcon />
                  </div>
                  <FileUpload.ItemName class={styles.ItemName} />
                  <FileUpload.ItemSizeText class={styles.ItemSizeText} />
                  <FileUpload.ItemRemoveTrigger class={styles.ItemDeleteTrigger}>
                    <XIcon />
                  </FileUpload.ItemRemoveTrigger>
                </FileUpload.Item>
              )}
            </For>
          </FileUpload.ItemGroup>
          <FileUpload.ItemGroup type="rejected" class={styles.ItemGroup}>
            <For each={fileUpload().rejectedFiles}>
              {(rejection) => (
                <FileUpload.Item file={rejection.file} class={styles.Item} data-rejected>
                  <div class={styles.ItemPreview}>
                    <CircleAlertIcon />
                  </div>
                  <FileUpload.ItemName class={styles.ItemName} />
                  <div class={styles.ErrorList}>
                    <For each={rejection.errors}>
                      {(error) => <span class={styles.ErrorItem}>{messages[error] ?? error}</span>}
                    </For>
                  </div>
                </FileUpload.Item>
              )}
            </For>
          </FileUpload.ItemGroup>
        </>
      )}
    </FileUpload.Context>
    <FileUpload.HiddenInput />
  </FileUpload.Root>
)
