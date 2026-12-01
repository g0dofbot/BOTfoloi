// A short lo-fi loop rendered offline with Web Audio — no audio files, no licensing.
// Four bars at 76 bpm: Fmaj7 · Am7 · Dm7 · G7, soft pad, bass, kick, swung hats and vinyl bed.

const BPM = 76;
const BEAT = 60 / BPM;
const BAR = BEAT * 4;
const BARS = 4;
const SAMPLE_RATE = 44100;

let cached = null;

function noiseBuffer(ctx, seconds) {
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  return buffer;
}

export async function renderLofi() {
  if (cached) return cached;
  const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  if (!Offline) return null;

  const ctx = new Offline(2, Math.ceil(SAMPLE_RATE * BAR * BARS), SAMPLE_RATE);

  const master = ctx.createGain();
  master.gain.value = 0.85;
  const lowpass = ctx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.value = 4600;
  const highpass = ctx.createBiquadFilter();
  highpass.type = 'highpass';
  highpass.frequency.value = 55;
  master.connect(lowpass);
  lowpass.connect(highpass);
  highpass.connect(ctx.destination);

  const white = noiseBuffer(ctx, 1);

  const pad = (freq, start, duration) => {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.055, start + 0.14);
    gain.gain.setValueAtTime(0.055, start + duration - 0.4);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1500;
    gain.connect(filter);
    filter.connect(master);

    [
      { type: 'sine', detune: 0, level: 0.7 },
      { type: 'triangle', detune: 5, level: 0.3 },
    ].forEach((voice) => {
      const osc = ctx.createOscillator();
      osc.type = voice.type;
      osc.frequency.value = freq;
      osc.detune.value = voice.detune;
      const voiceGain = ctx.createGain();
      voiceGain.gain.value = voice.level;
      osc.connect(voiceGain);
      voiceGain.connect(gain);
      osc.start(start);
      osc.stop(start + duration + 0.05);
    });
  };

  const bass = (freq, start) => {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.22, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);
    osc.connect(gain);
    gain.connect(master);
    osc.start(start);
    osc.stop(start + 0.6);
  };

  const kick = (start) => {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(118, start);
    osc.frequency.exponentialRampToValueAtTime(44, start + 0.16);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.5, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.26);
    osc.connect(gain);
    gain.connect(master);
    osc.start(start);
    osc.stop(start + 0.3);
  };

  const hat = (start, level) => {
    const source = ctx.createBufferSource();
    source.buffer = white;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 7200;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(level, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.06);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    source.start(start);
    source.stop(start + 0.08);
  };

  const chords = [
    [174.61, 220.0, 261.63, 329.63],
    [220.0, 261.63, 329.63, 392.0],
    [146.83, 174.61, 220.0, 261.63],
    [196.0, 246.94, 293.66, 349.23],
  ];

  chords.forEach((chord, index) => {
    const start = index * BAR;
    chord.forEach((freq) => pad(freq, start, BAR * 0.97));
    bass(chord[0] / 2, start);
    bass(chord[0] / 2, start + BEAT * 2.5);
    kick(start);
    kick(start + BEAT * 2);
    if (index % 2 === 1) kick(start + BEAT * 3.5);
    for (let step = 0; step < 8; step += 1) {
      hat(start + step * (BEAT / 2) + (step % 2 ? 0.02 : 0), step === 0 ? 0.055 : 0.032);
    }
  });

  // vinyl bed: a quiet hiss plus scattered crackle
  const hiss = ctx.createBufferSource();
  hiss.buffer = white;
  hiss.loop = true;
  const hissFilter = ctx.createBiquadFilter();
  hissFilter.type = 'bandpass';
  hissFilter.frequency.value = 2400;
  hissFilter.Q.value = 0.6;
  const hissGain = ctx.createGain();
  hissGain.gain.value = 0.012;
  hiss.connect(hissFilter);
  hissFilter.connect(hissGain);
  hissGain.connect(master);
  hiss.start(0);
  hiss.stop(BAR * BARS);

  for (let i = 0; i < 26; i += 1) {
    const start = Math.random() * BAR * BARS;
    const source = ctx.createBufferSource();
    source.buffer = white;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800 + Math.random() * 2600;
    filter.Q.value = 2;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.04 + Math.random() * 0.05, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.012);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    source.start(start);
    source.stop(start + 0.02);
  }

  cached = await ctx.startRendering();
  return cached;
}
