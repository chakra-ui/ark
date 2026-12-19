import '@ark-ui/web/hover-card'

import styles from 'styles/hover-card.module.css'

const profiles = [
  {
    value: 'sarah',
    name: 'Sarah Chen',
    username: '@sarah_chen',
    avatar: 'https://i.pravatar.cc/300?u=sarah',
    bio: 'Design Engineer at Acme Inc. Building beautiful interfaces.',
  },
  {
    value: 'alex',
    name: 'Alex Rivera',
    username: '@alex_r',
    avatar: 'https://i.pravatar.cc/300?u=alex',
    bio: 'Full-stack developer and open source contributor.',
  },
  {
    value: 'jordan',
    name: 'Jordan Lee',
    username: '@jordan_lee',
    avatar: 'https://i.pravatar.cc/300?u=jordan',
    bio: 'DevOps lead. Automating all the things.',
  },
]

type Profile = (typeof profiles)[number]

const trigger = (profile: Profile) =>
  /* html */ `<ark-hover-card-trigger value="${profile.value}"><a href="#" class="${styles.Trigger}">${profile.username}</a></ark-hover-card-trigger>`

const content = (profile: Profile) => /* html */ `
  <ark-hover-card-content value="${profile.value}" class="${styles.ViewportContent}">
    <div class="${styles.Body}">
      <div class="${styles.Header}">
        <img class="${styles.Avatar}" src="${profile.avatar}" alt="${profile.name}" />
      </div>
      <div>
        <p class="${styles.Name}">${profile.name}</p>
        <p class="${styles.Username}">${profile.username}</p>
      </div>
      <p class="${styles.Bio}">${profile.bio}</p>
    </div>
  </ark-hover-card-content>`

export function mount(root: HTMLElement) {
  root.innerHTML = /* html */ `
    <ark-hover-card>
      <p class="${styles.Paragraph}">Reviewed by ${profiles.map(trigger).join(', ')}</p>
      <ark-hover-card-positioner class="${styles.AnimatedPositioner}">
        <ark-hover-card-viewport class="${styles.Viewport}">
          ${profiles.map(content).join('')}
        </ark-hover-card-viewport>
      </ark-hover-card-positioner>
    </ark-hover-card>`
}
