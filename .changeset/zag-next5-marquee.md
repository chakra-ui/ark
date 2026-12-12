---
'@ark-ui/react': major
'@ark-ui/solid': major
'@ark-ui/svelte': major
'@ark-ui/vue': major
'@ark-ui/web': major
---

- **Marquee**: Rename `paused`, `defaultPaused` and `onPauseChange` to `playing`, `defaultPlaying` and
  `onPlayingChange`, with the value flipped. In Vue, `v-model:paused` becomes `v-model:playing`; in Svelte,
  `bind:paused` becomes `bind:playing`; in `@ark-ui/web`, the `paused` property and attribute become `playing`, and
  `pausechange` becomes `playingchange`.

  ```diff
  - <Marquee.Root paused={paused} onPauseChange={(e) => setPaused(e.paused)}>
  + <Marquee.Root playing={playing} onPlayingChange={(e) => setPlaying(e.playing)}>
  ```

- **Marquee**: Rename `api.resume()` to `api.play()`, `api.togglePause()` to `api.togglePlaying()`, and the
  `PauseStatusDetails` type to `PlayingChangeDetails`.
- **Marquee**: A hover or focus hold from `pauseOnInteraction` no longer changes `playing` or fires the callback. The
  root has `data-playing` while playing, and the content gets `data-paused` whenever the motion is stopped.
