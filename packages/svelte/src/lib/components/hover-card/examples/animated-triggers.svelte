<script lang="ts">
  import { HoverCard } from '@ark-ui/svelte/hover-card'
  import { Portal } from '@ark-ui/svelte/portal'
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
</script>

<HoverCard.Root>
  <p class={styles.Paragraph}>
    Reviewed by
    {#each profiles as profile, index (profile.value)}
      <span>
        <HoverCard.Trigger value={profile.value} class={styles.Trigger}>
          {#snippet render(props)}
            <a href="#{profile.value}" {...props()}>{profile.username}</a>
          {/snippet}
        </HoverCard.Trigger>{index < profiles.length - 1 ? ', ' : ''}
      </span>
    {/each}
  </p>
  <Portal>
    <HoverCard.Positioner class={styles.AnimatedPositioner}>
      <HoverCard.Viewport class={styles.Viewport}>
        {#each profiles as profile (profile.value)}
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
        {/each}
      </HoverCard.Viewport>
    </HoverCard.Positioner>
  </Portal>
</HoverCard.Root>
