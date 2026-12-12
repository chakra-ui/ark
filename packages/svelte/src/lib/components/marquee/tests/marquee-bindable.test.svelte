<script lang="ts">
  import { Marquee } from '../index.ts'

  let playing = $state(true)
</script>

<Marquee.Root bind:playing>
  <Marquee.Viewport>
    <Marquee.Content>
      <Marquee.Item>Ark UI</Marquee.Item>
    </Marquee.Content>
  </Marquee.Viewport>
  <Marquee.Context>
    {#snippet render(marquee)}
      <button type="button" onclick={() => marquee().pause()}>pause</button>
    {/snippet}
  </Marquee.Context>
</Marquee.Root>
<output data-testid="playing">{String(playing)}</output>
