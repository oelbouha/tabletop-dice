let sharedAudioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioContext) {
    sharedAudioContext = new AudioCtx();
  }
  if (sharedAudioContext.state === 'suspended') {
    sharedAudioContext.resume().catch(() => {});
  }
  return sharedAudioContext;
}

/**
 * Plays a short, crisp tactile WebAudio dice click (no external audio files).
 */
export function playDiceClick(enabled: boolean, pitchMultiplier = 1): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340 * pitchMultiplier, now);
    osc.frequency.exponentialRampToValueAtTime(110 * pitchMultiplier, now + 0.045);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.055);
  } catch {
    // Ignore audio context restrictions
  }
}

/**
 * Plays a quick multi-tap clatter when rolling dice.
 */
export function playDiceRollClatter(enabled: boolean, reducedMotion = false): void {
  if (!enabled) return;
  if (reducedMotion) {
    playDiceClick(true, 1.05);
    return;
  }

  const delays = [0, 55, 115, 185];
  const pitches = [1.1, 0.92, 1.24, 0.85];
  delays.forEach((delay, idx) => {
    setTimeout(() => {
      playDiceClick(true, pitches[idx]);
    }, delay);
  });
}
