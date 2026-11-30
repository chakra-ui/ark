import { createElement, Pipette, X } from 'lucide'

import '@ark-ui/web/color-picker'

import '@ark-ui/web/dialog'

import button from 'styles/button.module.css'

import dialog from 'styles/dialog.module.css'

import styles from 'styles/color-picker.module.css'

const icon = (node: typeof Pipette) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <ark-dialog>
    <ark-dialog-trigger><button class="${button.Root}">Open Dialog</button></ark-dialog-trigger>
    <ark-dialog-backdrop class="${dialog.Backdrop}"></ark-dialog-backdrop>
    <ark-dialog-positioner class="${dialog.Positioner}">
      <ark-dialog-content class="${dialog.Content}">
        <ark-dialog-close-trigger><button class="${dialog.CloseTrigger}">${icon(X)}</button></ark-dialog-close-trigger>
        <ark-dialog-title class="${dialog.Title}">Choose a color</ark-dialog-title>
        <ark-dialog-description class="${dialog.Description}">The color picker opens above the dialog content.</ark-dialog-description>
        <div class="${dialog.Body}">
          <ark-color-picker class="${styles.Root}" default-value="#eb5e41" unmount-on-exit>
            <ark-color-picker-label class="${styles.Label}">Color</ark-color-picker-label>
            <ark-color-picker-control class="${styles.Control}">
              <ark-color-picker-channel-input channel="hex"><input class="${styles.Input}" /></ark-color-picker-channel-input>
              <ark-color-picker-channel-input channel="alpha"><input class="${styles.ChannelInput}" /></ark-color-picker-channel-input>
              <ark-color-picker-trigger>
                <button class="${styles.Trigger}">
                  <span class="${styles.Swatch}">
                    <ark-color-picker-transparency-grid class="${styles.TransparencyGrid}"></ark-color-picker-transparency-grid>
                    <ark-color-picker-value-swatch class="${styles.ValueSwatch}"></ark-color-picker-value-swatch>
                  </span>
                </button>
              </ark-color-picker-trigger>
            </ark-color-picker-control>
            <ark-color-picker-positioner class="${styles.Positioner}">
              <ark-color-picker-content class="${styles.Content}">
                <template>
                  <ark-color-picker-area class="${styles.Area}">
                    <ark-color-picker-area-background class="${styles.AreaBackground}"></ark-color-picker-area-background>
                    <ark-color-picker-area-thumb class="${styles.AreaThumb}"></ark-color-picker-area-thumb>
                  </ark-color-picker-area>
                  <div class="${styles.SliderGroup}">
                    <ark-color-picker-eye-dropper-trigger>
                      <button class="${styles.EyeDropperTrigger}">${icon(Pipette)}</button>
                    </ark-color-picker-eye-dropper-trigger>
                    <div class="${styles.ChannelSliders}">
                      <ark-color-picker-channel-slider class="${styles.ChannelSlider}" channel="hue">
                        <ark-color-picker-channel-slider-track class="${styles.ChannelSliderTrack}"></ark-color-picker-channel-slider-track>
                        <ark-color-picker-channel-slider-thumb class="${styles.ChannelSliderThumb}"></ark-color-picker-channel-slider-thumb>
                      </ark-color-picker-channel-slider>
                      <ark-color-picker-channel-slider class="${styles.ChannelSlider}" channel="alpha">
                        <ark-color-picker-transparency-grid class="${styles.TransparencyGrid}"></ark-color-picker-transparency-grid>
                        <ark-color-picker-channel-slider-track class="${styles.ChannelSliderTrack}"></ark-color-picker-channel-slider-track>
                        <ark-color-picker-channel-slider-thumb class="${styles.ChannelSliderThumb}"></ark-color-picker-channel-slider-thumb>
                      </ark-color-picker-channel-slider>
                    </div>
                  </div>
                </template>
              </ark-color-picker-content>
            </ark-color-picker-positioner>
            <ark-color-picker-hidden-input></ark-color-picker-hidden-input>
          </ark-color-picker>
        </div>
      </ark-dialog-content>
    </ark-dialog-positioner>
  </ark-dialog>`
}
