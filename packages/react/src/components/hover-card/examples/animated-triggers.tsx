import { HoverCard } from '@ark-ui/react/hover-card'
import { Portal } from '@ark-ui/react/portal'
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
    <p className={styles.Paragraph}>
      Reviewed by{' '}
      {profiles.map((profile, index) => (
        <span key={profile.value}>
          <HoverCard.Trigger value={profile.value} render={<a href="#" className={styles.Trigger} />}>
            {profile.username}
          </HoverCard.Trigger>
          {index < profiles.length - 1 ? ', ' : ''}
        </span>
      ))}
    </p>
    <Portal>
      <HoverCard.Positioner className={styles.AnimatedPositioner}>
        <HoverCard.Viewport className={styles.Viewport}>
          {profiles.map((profile) => (
            <HoverCard.Content key={profile.value} value={profile.value} className={styles.ViewportContent}>
              <div className={styles.Body}>
                <div className={styles.Header}>
                  <img className={styles.Avatar} src={profile.avatar} alt={profile.name} />
                </div>
                <div>
                  <p className={styles.Name}>{profile.name}</p>
                  <p className={styles.Username}>{profile.username}</p>
                </div>
                <p className={styles.Bio}>{profile.bio}</p>
              </div>
            </HoverCard.Content>
          ))}
        </HoverCard.Viewport>
      </HoverCard.Positioner>
    </Portal>
  </HoverCard.Root>
)
