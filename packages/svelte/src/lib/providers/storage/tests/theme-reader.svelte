<script lang="ts">
  import { type ValueStorage, useStorage } from '../index.ts'

  const props: { storage: ValueStorage<string>; label: string } = $props()

  const theme = useStorage({ storage: props.storage })
</script>

<div>
  <output aria-label={props.label}>{theme.value()}</output>
  <button onclick={() => theme.set('dark')}>{props.label} dark</button>
  <button onclick={() => theme.remove()}>{props.label} reset</button>
</div>
