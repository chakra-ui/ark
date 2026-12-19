import '@ark-ui/web/marquee'

import button from 'styles/button.module.css'
import styles from 'styles/marquee.module.css'

const items = [
  { name: 'Apple', logo: '🍎' },
  { name: 'Banana', logo: '🍌' },
  { name: 'Cherry', logo: '🍒' },
  { name: 'Grape', logo: '🍇' },
  { name: 'Watermelon', logo: '🍉' },
  { name: 'Strawberry', logo: '🍓' },
]

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
  <div class="stack">
    <ark-marquee class="${styles.Root}" playing="true">
      <ark-marquee-viewport class="${styles.Viewport}">
        <ark-marquee-content class="${styles.Content}">
          ${items
            .map(
              (item) => /* html */ `
          <ark-marquee-item class="${styles.Item}">
            <span class="${styles.ItemLogo}">${item.logo}</span>
            <span class="${styles.ItemName}">${item.name}</span>
          </ark-marquee-item>`,
            )
            .join('')}
        </ark-marquee-content>
      </ark-marquee-viewport>
    </ark-marquee>
    <button type="button" class="${button.Root}">Pause</button>
  </div>`

  const marquee = root.querySelector('ark-marquee')!
  const toggle = root.querySelector('button')!

  const setPlaying = (playing: boolean) => {
    marquee.setAttribute('playing', String(playing))
    toggle.textContent = playing ? 'Pause' : 'Play'
  }

  marquee.addEventListener('playingchange', (event) => setPlaying(event.detail.playing))
  toggle.addEventListener('click', () => setPlaying(marquee.getAttribute('playing') !== 'true'))
}
