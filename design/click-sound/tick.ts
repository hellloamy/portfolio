// Not in use. To bring it back, move this to src/lib/ and add onClick={playTick} to the <Link> in
// src/components/ProjectCard.tsx.

let context: AudioContext | undefined

/** Adds a small woody tick to `ctx` at `at` seconds: a puff of noise over a short falling knock */
export function addTick(ctx: BaseAudioContext, at: number) {
  // Each one is pitched a little differently, like tapping something real
  const pitch = 0.97 + Math.random() * 0.06

  const noise = ctx.createBufferSource()
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.03), ctx.sampleRate)
  const samples = buffer.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
  noise.buffer = buffer
  const band = ctx.createBiquadFilter()
  band.type = 'bandpass'
  band.frequency.value = 2500 * pitch
  band.Q.value = 3
  noise.connect(band)

  const knock = ctx.createOscillator()
  knock.frequency.setValueAtTime(860 * pitch, at)
  knock.frequency.exponentialRampToValueAtTime(560 * pitch, at + 0.03)

  const fade = (source: AudioNode, volume: number, length: number) => {
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0, at)
    gain.gain.linearRampToValueAtTime(volume, at + 0.001)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
    source.connect(gain).connect(ctx.destination)
  }
  fade(band, 0.068, 0.026)
  fade(knock, 0.03, 0.034)

  noise.start(at)
  knock.start(at)
  knock.stop(at + 0.04)
}

/** Plays the tick. Call it from a click, since browsers keep sound off until there's been one. */
export async function playTick() {
  try {
    context ??= new AudioContext({ latencyHint: 'interactive' })
    if (context.state !== 'running') await context.resume()
    addTick(context, context.currentTime + 0.005)
  } catch {
    // No sound is fine, the link still works
  }
}
