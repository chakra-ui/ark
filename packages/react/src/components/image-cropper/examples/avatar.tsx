import { ImageCropper, useImageCropper } from '@ark-ui/react/image-cropper'
import { ZoomInIcon, ZoomOutIcon } from 'lucide-react'
import { useState } from 'react'
import button from 'styles/button.module.css'
import styles from 'styles/image-cropper.module.css'

export const Avatar = () => {
  const imageCropper = useImageCropper({ cropShape: 'circle', minZoom: 1, maxZoom: 3 })
  const [avatar, setAvatar] = useState<string | null>(null)

  const save = async () => {
    const result = await imageCropper.getCroppedImage({ output: 'dataUrl', maxSize: { width: 96, height: 96 } })
    if (typeof result === 'string') setAvatar(result)
  }

  return (
    <div className={styles.AvatarEditor}>
      <h3>Profile photo</h3>
      <p>Drag the circle over your face, then zoom to fit.</p>

      <ImageCropper.RootProvider className={styles.Root} value={imageCropper}>
        <ImageCropper.Viewport className={styles.Viewport}>
          <ImageCropper.Image
            className={styles.Image}
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=640&h=640&fit=crop"
            alt="Uploaded photo"
            crossOrigin="anonymous"
          />
          <ImageCropper.Selection className={styles.Selection}>
            {ImageCropper.placements.map((placement) => (
              <ImageCropper.Handle className={styles.Handle} key={placement} placement={placement}>
                <div />
              </ImageCropper.Handle>
            ))}
          </ImageCropper.Selection>
        </ImageCropper.Viewport>
      </ImageCropper.RootProvider>

      <label className={styles.ZoomControl}>
        <ZoomOutIcon aria-hidden />
        <input
          type="range"
          aria-label="Zoom"
          min={1}
          max={3}
          step={0.05}
          value={imageCropper.zoom}
          onChange={(event) => imageCropper.setZoom(Number(event.currentTarget.value))}
        />
        <ZoomInIcon aria-hidden />
      </label>

      <button className={button.Root} data-variant="solid" onClick={save}>
        Save photo
      </button>

      <div className={styles.Profile}>
        {avatar ? <img src={avatar} alt="Your avatar" /> : <span data-placeholder />}
        <div>
          <strong>Claire Bennett</strong>
          <small>{avatar ? 'Photo updated' : 'No photo yet'}</small>
        </div>
      </div>
    </div>
  )
}
