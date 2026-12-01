import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { renderLofi } from '../lib/lofi';

const BARS = 14;

export default function DeckRail() {
  const [playing, setPlaying] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [levels, setLevels] = useState(() => Array(BARS).fill(0.16));
  const ctxRef = useRef(null);
  const sourceRef = useRef(null);
  const analyserRef = useRef(null);
  const frameRef = useRef(0);

  useEffect(
    () => () => {
      sourceRef.current?.stop?.();
      sourceRef.current?.disconnect?.();
      ctxRef.current?.close?.();
      cancelAnimationFrame(frameRef.current);
    },
    []
  );

  useEffect(() => {
    if (!playing) return undefined;
    const analyser = analyserRef.current;
    if (!analyser) return undefined;
    const data = new Uint8Array(analyser.frequencyBinCount);

    const tick = () => {
      analyser.getByteFrequencyData(data);
      setLevels(
        Array.from({ length: BARS }, (_, i) => {
          const from = Math.floor((i / BARS) * data.length * 0.62) + 1;
          const peak = Math.max(data[from] || 0, data[from + 1] || 0);
          return Math.max(0.14, Math.min(1, peak / 180));
        })
      );
      frameRef.current = requestAnimationFrame(tick);
    };

    tick();
    return () => cancelAnimationFrame(frameRef.current);
  }, [playing]);

  const stop = () => {
    try {
      sourceRef.current?.stop?.();
    } catch {
      /* already stopped */
    }
    sourceRef.current?.disconnect?.();
    sourceRef.current = null;
    analyserRef.current = null;
    setPlaying(false);
    setLevels(Array(BARS).fill(0.16));
  };

  const toggle = async () => {
    if (playing) {
      stop();
      return;
    }
    if (busy) return;

    setBusy(true);
    setFailed(false);
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) throw new Error('no audio context');
      if (!ctxRef.current) ctxRef.current = new AudioCtx();
      const ctx = ctxRef.current;
      await ctx.resume();

      const buffer = await renderLofi();
      if (!buffer) throw new Error('no buffer');

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.78;

      const gain = ctx.createGain();
      gain.gain.value = 0.3;

      source.connect(analyser);
      analyser.connect(gain);
      gain.connect(ctx.destination);
      source.start();

      sourceRef.current = source;
      analyserRef.current = analyser;
      setPlaying(true);
    } catch {
      setFailed(true);
    }
    setBusy(false);
  };

  return (
    <aside className="rail rail-right deck" aria-label="Background music">
      <span className="rail-tag">rail 02</span>

      <div className={`deck-disc${playing ? ' is-playing' : ''}`} aria-hidden="true" />

      <div className="deck-meta">
        <b>margin notes</b>
        <span>side a · 76 bpm</span>
      </div>

      <div className="deck-wave" aria-hidden="true">
        {levels.map((level, index) => (
          <span key={index} style={{ height: `${Math.round(level * 100)}%` }} />
        ))}
      </div>

      <button
        type="button"
        className="deck-btn"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? 'Pause background music' : 'Play background music'}
      >
        {playing ? <Pause size={12} /> : <Play size={12} />}
        <span>{busy ? 'loading' : playing ? 'pause' : 'play'}</span>
      </button>

      {failed && <span className="deck-err">audio unavailable</span>}
    </aside>
  );
}
