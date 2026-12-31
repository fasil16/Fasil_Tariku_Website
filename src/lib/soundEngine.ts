"use client";

/**
 * Zero-dependency Web Audio API tactile mechanical soundscape.
 * Strictly OFF by default until the user explicitly enables it (`localStorage`).
 * Synthesizes whisper-quiet sub-20ms mechanical detents resembling a precision dial.
 */

export const SOUND_STORAGE_KEY = "ftw-sound";

let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    try {
      audioCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(SOUND_STORAGE_KEY) === "on";
  } catch {
    return false;
  }
}

export function setSoundPreference(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(SOUND_STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    // Ignore storage errors
  }
}

function clickPulse(freqStart: number, freqEnd: number, durationSec: number, gainPeak: number) {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(freqStart, now);
  osc.frequency.exponentialRampToValueAtTime(freqEnd, now + durationSec);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.005);
}

/** Subtle detent tick for buttons, tabs, and keyboard navigation. */
export function playDetent(): void {
  if (!isSoundEnabled()) return;
  clickPulse(920, 320, 0.016, 0.035);
}

/** Distinct double-pitch click when toggling modes (Blueprint / Swiss Index / Sound). */
export function playToggle(on: boolean): void {
  if (!on && !isSoundEnabled()) return;
  if (on) {
    clickPulse(640, 1180, 0.019, 0.04);
  } else {
    clickPulse(980, 420, 0.018, 0.035);
  }
}

/** Soft confirmation chime for copy / vCard / sandbox actions. */
export function playConfirm(): void {
  if (!isSoundEnabled()) return;
  clickPulse(880, 1320, 0.022, 0.032);
}
