<script setup lang="ts">
import { ImageCropper, useImageCropper } from '@ark-ui/vue/image-cropper'
import { ZoomInIcon, ZoomOutIcon } from 'lucide-vue-next'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/image-cropper.module.css'

const imageCropper = useImageCropper({ cropShape: 'circle', minZoom: 1, maxZoom: 3 })
const avatar = ref<string | null>(null)

const save = async () => {
  const result = await imageCropper.value.getCroppedImage({ output: 'dataUrl', maxSize: { width: 96, height: 96 } })
  if (typeof result === 'string') avatar.value = result
}

const onZoom = (event: Event) => {
  imageCropper.value.setZoom(Number((event.currentTarget as HTMLInputElement).value))
}
</script>

<template>
  <div :class="styles.AvatarEditor">
    <h3>Profile photo</h3>
    <p>Drag the circle over your face, then zoom to fit.</p>

    <ImageCropper.RootProvider :class="styles.Root" :value="imageCropper">
      <ImageCropper.Viewport :class="styles.Viewport">
        <ImageCropper.Image
          :class="styles.Image"
          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=640&h=640&fit=crop"
          alt="Uploaded photo"
          crossorigin="anonymous"
        />
        <ImageCropper.Selection :class="styles.Selection">
          <ImageCropper.Handle
            v-for="placement in ImageCropper.placements"
            :key="placement"
            :class="styles.Handle"
            :placement="placement"
          >
            <div />
          </ImageCropper.Handle>
        </ImageCropper.Selection>
      </ImageCropper.Viewport>
    </ImageCropper.RootProvider>

    <label :class="styles.ZoomControl">
      <ZoomOutIcon aria-hidden="true" />
      <input type="range" aria-label="Zoom" min="1" max="3" step="0.05" :value="imageCropper.zoom" @input="onZoom" />
      <ZoomInIcon aria-hidden="true" />
    </label>

    <button :class="button.Root" data-variant="solid" @click="save">Save photo</button>

    <div :class="styles.Profile">
      <img v-if="avatar" :src="avatar" alt="Your avatar" />
      <span v-else data-placeholder />
      <div>
        <strong>Claire Bennett</strong>
        <small>{{ avatar ? 'Photo updated' : 'No photo yet' }}</small>
      </div>
    </div>
  </div>
</template>
