<script lang="ts">
  import { Splitter } from '../index.ts'

  let size = $state([50, 50])
</script>

<output>{size.join(', ')}</output>
<Splitter.Root panels={[{ id: 'a' }, { id: 'b' }]} bind:size>
  <Splitter.Panel id="a">A</Splitter.Panel>
  <Splitter.ResizeTrigger id="a:b" aria-label="Resize" />
  <Splitter.Panel id="b">B</Splitter.Panel>
</Splitter.Root>
