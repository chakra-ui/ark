import { createElement, ZoomIn, ZoomOut } from 'lucide'

import { imageCropperPlacements } from '@ark-ui/web/image-cropper'

import button from 'styles/button.module.css'
import styles from 'styles/image-cropper.module.css'

const icon = (node: typeof ZoomIn) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div class="${styles.AvatarEditor}">
    <h3>Profile photo</h3>
    <p>Drag the circle over your face, then zoom to fit.</p>
    <ark-image-cropper class="${styles.Root}" crop-shape="circle" min-zoom="1" max-zoom="3">
      <ark-image-cropper-viewport class="${styles.Viewport}">
        <ark-image-cropper-image>
          <img class="${styles.Image}" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=640&h=640&fit=crop" alt="Uploaded photo" crossorigin="anonymous" />
        </ark-image-cropper-image>
        <ark-image-cropper-selection class="${styles.Selection}">
          ${imageCropperPlacements
            .map(
              (placement) =>
                /* html */ `<ark-image-cropper-handle class="${styles.Handle}" placement="${placement}"><div></div></ark-image-cropper-handle>`,
            )
            .join('')}
        </ark-image-cropper-selection>
      </ark-image-cropper-viewport>
    </ark-image-cropper>
    <label class="${styles.ZoomControl}">
      ${icon(ZoomOut)}
      <input type="range" aria-label="Zoom" min="1" max="3" step="0.05" value="1" />
      ${icon(ZoomIn)}
    </label>
    <button class="${button.Root}" data-variant="solid" data-save>Save photo</button>
    <div class="${styles.Profile}">
      <span data-placeholder></span>
      <div><strong>Claire Bennett</strong><small>No photo yet</small></div>
    </div>
  </div>`

  const cropper = root.querySelector('ark-image-cropper')!
  const slider = root.querySelector<HTMLInputElement>('input[type="range"]')!
  const profile = root.querySelector<HTMLElement>(`.${styles.Profile}`)!

  slider.addEventListener('input', () => cropper.setAttribute('zoom', slider.value))
  cropper.addEventListener('zoomchange', (event) => {
    slider.value = String(event.detail.zoom)
    cropper.setAttribute('zoom', String(event.detail.zoom))
  })

  root.querySelector('[data-save]')!.addEventListener('click', async () => {
    await cropper.ready
    const result = await cropper.api!.getCroppedImage({ output: 'dataUrl', maxSize: { width: 96, height: 96 } })
    if (typeof result !== 'string') return
    const avatar = document.createElement('img')
    avatar.src = result
    avatar.alt = 'Your avatar'
    profile.firstElementChild!.replaceWith(avatar)
    profile.querySelector('small')!.textContent = 'Photo updated'
  })
}
