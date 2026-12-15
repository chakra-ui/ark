<script lang="ts">
  import PortalOwnerChildFixture from './portal-owner-child-fixture.svelte'

  let data: { items: string[] } | null = $state({ items: ['a', 'b'] })
</script>

{#if data}
  <PortalOwnerChildFixture items={data.items} onready={() => (data = null)} />
{/if}
