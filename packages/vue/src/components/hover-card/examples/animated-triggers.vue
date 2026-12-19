<script setup lang="ts">
import { HoverCard } from '@ark-ui/vue/hover-card'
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

<template>
  <HoverCard.Root>
    <p :class="styles.Paragraph">
      Reviewed by
      <span v-for="(profile, index) in profiles" :key="profile.value">
        <HoverCard.Trigger :value="profile.value" :class="styles.Trigger" #render="ctx">
          <a href="#" v-bind="ctx.props">{{ profile.username }}</a>
        </HoverCard.Trigger>
        {{ index < profiles.length - 1 ? ', ' : '' }}
      </span>
    </p>
    <Teleport to="body">
      <HoverCard.Positioner :class="styles.AnimatedPositioner">
        <HoverCard.Viewport :class="styles.Viewport">
          <HoverCard.Content
            v-for="profile in profiles"
            :key="profile.value"
            :value="profile.value"
            :class="styles.ViewportContent"
          >
            <div :class="styles.Body">
              <div :class="styles.Header">
                <img :class="styles.Avatar" :src="profile.avatar" :alt="profile.name" />
              </div>
              <div>
                <p :class="styles.Name">{{ profile.name }}</p>
                <p :class="styles.Username">{{ profile.username }}</p>
              </div>
              <p :class="styles.Bio">{{ profile.bio }}</p>
            </div>
          </HoverCard.Content>
        </HoverCard.Viewport>
      </HoverCard.Positioner>
    </Teleport>
  </HoverCard.Root>
</template>
