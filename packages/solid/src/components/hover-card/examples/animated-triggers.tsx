import { HoverCard } from '@ark-ui/solid/hover-card'
import { For } from 'solid-js'
import { Portal } from '@solidjs/web'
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

export const AnimatedTriggers = () => (
  <HoverCard.Root>
    <p class={styles.Paragraph}>
      Reviewed by{' '}
      <For each={profiles}>
        {(profile, index) => (
          <span>
            <HoverCard.Trigger
              value={profile.value}
              render={(props) => <a href="#" class={styles.Trigger} {...props()} />}
            >
              {profile.username}
            </HoverCard.Trigger>
            {index() < profiles.length - 1 ? ', ' : ''}
          </span>
        )}
      </For>
    </p>
    <Portal>
      <HoverCard.Positioner class={styles.AnimatedPositioner}>
        <HoverCard.Viewport class={styles.Viewport}>
          <For each={profiles}>
            {(profile) => (
              <HoverCard.Content value={profile.value} class={styles.ViewportContent}>
                <div class={styles.Body}>
                  <div class={styles.Header}>
                    <img class={styles.Avatar} src={profile.avatar} alt={profile.name} />
                  </div>
                  <div>
                    <p class={styles.Name}>{profile.name}</p>
                    <p class={styles.Username}>{profile.username}</p>
                  </div>
                  <p class={styles.Bio}>{profile.bio}</p>
                </div>
              </HoverCard.Content>
            )}
          </For>
        </HoverCard.Viewport>
      </HoverCard.Positioner>
    </Portal>
  </HoverCard.Root>
)
