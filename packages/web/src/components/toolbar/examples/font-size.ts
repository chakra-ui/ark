import { createElement, Minus, Plus } from 'lucide'

import '@ark-ui/web/number-input'
import '@ark-ui/web/toolbar'

import styles from 'styles/toolbar.module.css'

const icon = (node: typeof Minus) => createElement(node, { 'aria-hidden': 'true' }).outerHTML

const min = 8
const max = 72

export function mount(root: HTMLElement) {
  const host = document.createElement('div')
  host.className = styles.Editor
  host.innerHTML = /* html */ `
    <ark-toolbar class="${styles.Root}" aria-label="Formatting">
      <ark-toolbar-item value="smaller"><button class="${styles.Item}" aria-label="Decrease font size">${icon(Minus)}</button></ark-toolbar-item>
      <ark-number-input min="${min}" max="${max}" value="16">
        <ark-toolbar-input value="font-size">
          <ark-number-input-input><input class="${styles.Input}" aria-label="Font size" /></ark-number-input-input>
        </ark-toolbar-input>
      </ark-number-input>
      <ark-toolbar-item value="larger"><button class="${styles.Item}" aria-label="Increase font size">${icon(Plus)}</button></ark-toolbar-item>
    </ark-toolbar>
    <p class="${styles.Preview}">Release notes</p>`

  const toolbar = host.querySelector('ark-toolbar')!
  const numberInput = host.querySelector('ark-number-input')!
  const smaller = host.querySelector('ark-toolbar-item[value=smaller]')!
  const larger = host.querySelector('ark-toolbar-item[value=larger]')!
  const preview = host.querySelector('p')!

  const setSize = (value: number | null) => {
    const size = value ?? 16
    numberInput.setAttribute('value', String(size))
    preview.style.fontSize = `${size}px`
    smaller.toggleAttribute('disabled', size <= min)
    larger.toggleAttribute('disabled', size >= max)
    toolbar.render()
  }

  toolbar.ready.then(() => {
    numberInput.ids = { input: toolbar.api!.getItemId('font-size') }
  })

  setSize(16)
  numberInput.addEventListener('valuechange', (event) => setSize(event.detail.value))
  smaller.addEventListener('click', () => setSize(Math.max(min, Number(numberInput.getAttribute('value')) - 1)))
  larger.addEventListener('click', () => setSize(Math.min(max, Number(numberInput.getAttribute('value')) + 1)))
  root.replaceChildren(host)
}
