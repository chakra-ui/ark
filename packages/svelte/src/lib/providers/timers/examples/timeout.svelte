<script lang="ts">
  import { useTimeout } from '@ark-ui/svelte/timers'
  import button from 'styles/button.module.css'

  let copied = $state(false)
  const timeout = useTimeout()

  const copy = () => {
    copied = true
    timeout.start(1500, () => (copied = false))
  }
</script>

<button type="button" class={button.Root} onclick={copy}>
  {copied ? 'Copied' : 'Copy link'}
</button>
