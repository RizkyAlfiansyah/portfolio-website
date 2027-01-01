// Keyboard clicks by handygaber, https://freesound.org/people/handygaber/sounds/499773/ (CC0 1.0).
export type SwitchSound = {
  press(key: number): void;
  release(key: number): void;
  muted: boolean;
  dispose(): void;
};

type Slice = [start: number, length: number];

// public/sounds/switch.wav holds 5 presses then 4 releases, back to back.
const PRESSES: Slice[] = [
  [0, 0.071],
  [0.071, 0.072],
  [0.143, 0.072],
  [0.215, 0.103],
  [0.318, 0.072],
];
const RELEASES: Slice[] = [
  [0.39, 0.071],
  [0.461, 0.063],
  [0.524, 0.068],
  [0.592, 0.07],
];

export function createSwitchSound(load: () => Promise<ArrayBuffer>): SwitchSound {
  let disposed = false;
  let buffer: AudioBuffer | null = null;
  let ctx: AudioContext | null = null;
  let input: AudioNode | null = null;
  let lastPress = -1;
  let lastRelease = -1;

  const decoding = (async () => {
    try {
      if (typeof window === "undefined") return;
      const Offline = window.OfflineAudioContext ?? (window as unknown as { webkitOfflineAudioContext?: typeof OfflineAudioContext }).webkitOfflineAudioContext;
      if (!Offline) return;
      const bytes = await load();
      if (disposed) return;
      const decoded = await new Offline(1, 1, 32000).decodeAudioData(bytes);
      if (!disposed) buffer = decoded;
    } catch {
      // Bad file or no Web Audio: stay silent.
    }
  })();

  const sound: SwitchSound = {
    muted: false,
    dispose() {
      disposed = true;
      void ctx?.close().catch(() => {});
      ctx = null;
      input = null;
      buffer = null;
    },
    press(key) {
      if (!sound.muted) play(PRESSES, 0.75, key, "press");
    },
    release(key) {
      if (!sound.muted) play(RELEASES, 0.55, key, "release");
    },
  };

  function ensureContext() {
    if (ctx) return ctx;
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
    input = ctx.createGain();
    const limiter = ctx.createWaveShaper();
    limiter.curve = limiterCurve();
    input.connect(limiter);
    limiter.connect(ctx.destination);
    return ctx;
  }

  function play(slices: Slice[], gain: number, key: number, kind: "press" | "release") {
    try {
      if (disposed || typeof window === "undefined" || sound.muted) return;
      // iOS needs the resume call inside the input event, even while decoding.
      const c = ensureContext();
      if (!c || !input) return;
      if (c.state !== "running") void c.resume().catch(() => {});
      if (!buffer) {
        const deadline = performance.now() + 100;
        void decoding.then(() => {
          if (buffer && performance.now() <= deadline) play(slices, gain, key, kind);
        });
        return;
      }

      const last = kind === "press" ? lastPress : lastRelease;
      let i = Math.floor(Math.random() * slices.length);
      if (last >= 0 && i === last) i = (i + 1) % slices.length;
      if (kind === "press") lastPress = i;
      else lastRelease = i;

      const [start, length] = slices[i];
      const keyPitch = ((((key * 7) % 9) - 4) / 4) * 0.02;
      const pitch = 1 + keyPitch + (Math.random() * 2 - 1) * 0.04;
      const volume = gain * Math.pow(10, ((Math.random() * 2 - 1) * 1.5) / 20);

      const source = c.createBufferSource();
      source.buffer = buffer;
      source.playbackRate.value = pitch;
      const voice = c.createGain();
      voice.gain.value = volume;
      source.connect(voice);
      voice.connect(input);
      source.onended = () => {
        source.disconnect();
        voice.disconnect();
      };
      source.start(c.currentTime, start, length);
    } catch {
      // Sound must never break the page.
    }
  }

  return sound;
}

// Linear below the knee, soft-clipped above it, so dense overlap never hits 0 dBFS.
function limiterCurve() {
  const curve = new Float32Array(1024);
  const knee = 0.7;
  for (let i = 0; i < curve.length; i++) {
    const x = (i / (curve.length - 1)) * 2 - 1;
    const a = Math.abs(x);
    curve[i] = Math.sign(x) * (a <= knee ? a : knee + (0.98 - knee) * Math.tanh(((a - knee) * 2) / (0.98 - knee)));
  }
  return curve;
}
