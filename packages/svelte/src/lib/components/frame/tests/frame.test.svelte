<script lang="ts">
  import { Frame, type FrameProps } from '@ark-ui/svelte/frame'

  const props: FrameProps = $props()
</script>

<Frame title="Preview" {...props}>
  <p>Inside the frame</p>
</Frame>
