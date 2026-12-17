import { useCallback, useEffect, useRef, useState } from 'react';
import type { AudioSettings } from '../types/game';

export type SfxType = 'click' | 'correct' | 'wrong' | 'unlock' | 'reward';

// Pleasant copyright-free pentatonic adventure notes (C major pentatonic)
const MELODY_FREQS = [261.63, 293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66];

export function useAudio(
  settings: AudioSettings,
  onUpdateSettings: (partial: Partial<AudioSettings>) => void
) {
  const ctxRef = useRef<AudioContext | null>(null);
  const musicTimerRef = useRef<number | null>(null);
  const stepRef = useRef(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const ensureContext = useCallback(() => {
    if (!hasInteracted) {
      setHasInteracted(true);
    }
    if (!ctxRef.current && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        ctxRef.current = new AudioCtx();
      }
    }
    if (ctxRef.current && ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, [hasInteracted]);

  const playTone = useCallback(
    (freq: number, duration: number, type: OscillatorType = 'sine', gainScale = 0.14) => {
      const ctx = ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      const vol = Math.max(0.01, settings.volume * gainScale);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.03);
    },
    [ensureContext, settings.volume]
  );

  const playSfx = useCallback(
    (type: SfxType) => {
      if (!settings.sfxEnabled) return;
      if (type === 'click') {
        playTone(520, 0.08, 'triangle', 0.12);
      } else if (type === 'correct') {
        playTone(523.25, 0.14, 'triangle', 0.16);
        window.setTimeout(() => playTone(659.25, 0.16, 'triangle', 0.16), 90);
        window.setTimeout(() => playTone(783.99, 0.24, 'triangle', 0.16), 180);
      } else if (type === 'wrong') {
        playTone(240, 0.16, 'sine', 0.14);
        window.setTimeout(() => playTone(196, 0.22, 'sine', 0.14), 120);
      } else if (type === 'unlock') {
        playTone(392, 0.12, 'triangle', 0.14);
        window.setTimeout(() => playTone(523.25, 0.18, 'triangle', 0.15), 110);
      } else if (type === 'reward') {
        [523.25, 659.25, 783.99, 1046.5].forEach((note, i) => {
          window.setTimeout(() => playTone(note, 0.26, 'triangle', 0.17), i * 110);
        });
      }
    },
    [playTone, settings.sfxEnabled]
  );

  // Soft background melody loop — ONLY runs after explicit user interaction & when musicEnabled is true
  useEffect(() => {
    if (!settings.musicEnabled || !hasInteracted) {
      if (musicTimerRef.current) {
        window.clearInterval(musicTimerRef.current);
        musicTimerRef.current = null;
      }
      return;
    }

    musicTimerRef.current = window.setInterval(() => {
      const freq = MELODY_FREQS[stepRef.current % MELODY_FREQS.length];
      stepRef.current += 1;
      playTone(freq, 0.45, 'sine', 0.05);
    }, 620);

    return () => {
      if (musicTimerRef.current) {
        window.clearInterval(musicTimerRef.current);
        musicTimerRef.current = null;
      }
    };
  }, [settings.musicEnabled, hasInteracted, playTone]);

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speakIndonesian = useCallback(
    (text: string) => {
      if (!hasInteracted) setHasInteracted(true);
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 0.96;
      utterance.pitch = 1.05;
      utterance.volume = Math.min(1, Math.max(0.1, settings.volume));

      const voices = window.speechSynthesis.getVoices();
      const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
      if (idVoice) {
        utterance.voice = idVoice;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    [hasInteracted, settings.volume]
  );

  const toggleMusic = useCallback(() => {
    ensureContext();
    onUpdateSettings({ musicEnabled: !settings.musicEnabled });
  }, [ensureContext, onUpdateSettings, settings.musicEnabled]);

  const toggleSfx = useCallback(() => {
    ensureContext();
    onUpdateSettings({ sfxEnabled: !settings.sfxEnabled });
  }, [ensureContext, onUpdateSettings, settings.sfxEnabled]);

  const toggleVoice = useCallback(() => {
    ensureContext();
    const next = !settings.voiceEnabled;
    if (!next) stopSpeech();
    onUpdateSettings({ voiceEnabled: next });
  }, [ensureContext, onUpdateSettings, settings.voiceEnabled, stopSpeech]);

  const setVolume = useCallback(
    (volume: number) => {
      ensureContext();
      onUpdateSettings({ volume });
    },
    [ensureContext, onUpdateSettings]
  );

  useEffect(() => {
    return () => {
      stopSpeech();
      if (musicTimerRef.current) {
        window.clearInterval(musicTimerRef.current);
      }
    };
  }, [stopSpeech]);

  return {
    isSpeaking,
    speechSupported: typeof window !== 'undefined' && 'speechSynthesis' in window,
    playSfx,
    speakIndonesian,
    stopSpeech,
    toggleMusic,
    toggleSfx,
    toggleVoice,
    setVolume,
    markInteracted: () => ensureContext(),
  };
}
