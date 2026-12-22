import { ImageCropper, useImageCropper } from '@ark-ui/solid/image-cropper'
import { ZoomInIcon, ZoomOutIcon } from 'lucide-solid'
import { For, Show, createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/image-cropper.module.css'

export const Avatar = () => {
  const imageCropper = useImageCropper({ cropShape: 'circle', minZoom: 1, maxZoom: 3 })
  const [avatar, setAvatar] = createSignal<string | null>(null)

  const save = async () => {
    const result = await imageCropper().getCroppedImage({ output: 'dataUrl', maxSize: { width: 96, height: 96 } })
    if (typeof result === 'string') setAvatar(result)
  }

  return (
    <div class={styles.AvatarEditor}>
      <h3>Profile photo</h3>
      <p>Drag the circle over your face, then zoom to fit.</p>

      <ImageCropper.RootProvider class={styles.Root} value={imageCropper}>
        <ImageCropper.Viewport class={styles.Viewport}>
          <ImageCropper.Image
            class={styles.Image}
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=640&h=640&fit=crop"
            alt="Uploaded photo"
            crossorigin="anonymous"
          />
          <ImageCropper.Selection class={styles.Selection}>
            <For each={ImageCropper.placements}>
              {(placement) => (
                <ImageCropper.Handle class={styles.Handle} placement={placement}>
                  <div />
                </ImageCropper.Handle>
              )}
            </For>
          </ImageCropper.Selection>
        </ImageCropper.Viewport>
      </ImageCropper.RootProvider>

      <label class={styles.ZoomControl}>
        <ZoomOutIcon aria-hidden="true" />
        <input
          type="range"
          aria-label="Zoom"
          min={1}
          max={3}
          step={0.05}
          value={imageCropper().zoom}
          onInput={(event) => imageCropper().setZoom(Number(event.currentTarget.value))}
        />
        <ZoomInIcon aria-hidden="true" />
      </label>

      <button class={button.Root} data-variant="solid" onClick={save}>
        Save photo
      </button>

      <div class={styles.Profile}>
        <Show when={avatar()} fallback={<span data-placeholder />}>
          {(src) => <img src={src()} alt="Your avatar" />}
        </Show>
        <div>
          <strong>Claire Bennett</strong>
          <small>{avatar() ? 'Photo updated' : 'No photo yet'}</small>
        </div>
      </div>
    </div>
  )
}
