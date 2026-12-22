import { FileUpload, type FileUploadFileError } from '@ark-ui/react/file-upload'
import { AlertCircleIcon, FileIcon, UploadIcon, XIcon } from 'lucide-react'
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
  <FileUpload.Root multiple validate={validate} className={styles.Root}>
    <FileUpload.Label className={styles.Label}>Upload to team drive</FileUpload.Label>
    <FileUpload.Dropzone className={styles.Dropzone}>
      <UploadIcon className={styles.DropzoneIcon} />
      <div className={styles.DropzoneContent}>
        <span className={styles.DropzoneTitle}>Drop files here</span>
        <span className={styles.DropzoneDescription}>Names must work on every teammate’s computer</span>
      </div>
    </FileUpload.Dropzone>

    <FileUpload.Context>
      {({ acceptedFiles, rejectedFiles }) => (
        <>
          <FileUpload.ItemGroup type="accepted" className={styles.ItemGroup}>
            {acceptedFiles.map((file) => (
              <FileUpload.Item key={file.name} file={file} className={styles.Item}>
                <div className={styles.ItemPreview}>
                  <FileIcon />
                </div>
                <FileUpload.ItemName className={styles.ItemName} />
                <FileUpload.ItemSizeText className={styles.ItemSizeText} />
                <FileUpload.ItemRemoveTrigger className={styles.ItemDeleteTrigger}>
                  <XIcon />
                </FileUpload.ItemRemoveTrigger>
              </FileUpload.Item>
            ))}
          </FileUpload.ItemGroup>
          <FileUpload.ItemGroup type="rejected" className={styles.ItemGroup}>
            {rejectedFiles.map(({ file, errors }) => (
              <FileUpload.Item key={file.name} file={file} className={styles.Item} data-rejected>
                <div className={styles.ItemPreview}>
                  <AlertCircleIcon />
                </div>
                <FileUpload.ItemName className={styles.ItemName} />
                <div className={styles.ErrorList}>
                  {errors.map((error) => (
                    <span key={error} className={styles.ErrorItem}>
                      {messages[error] ?? error}
                    </span>
                  ))}
                </div>
              </FileUpload.Item>
            ))}
          </FileUpload.ItemGroup>
        </>
      )}
    </FileUpload.Context>
    <FileUpload.HiddenInput />
  </FileUpload.Root>
)
