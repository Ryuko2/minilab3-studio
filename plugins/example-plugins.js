// MiniLab 3 Studio: example plugin pack
// Drop this file onto the app (or Plugins > Install plugin file) to add:
//   1. "FM Bell"      instrument  (choose it in "Keys play")
//   2. "Bitcrusher"   effect      (appears in FX > Plugin inserts)
//   3. "Chord Pads"   controller  (pads 9-16 play chords on the current instrument)
// Every param below shows up in the app and can be MIDI-learned to a knob or fader.

// ---------- 1. FM Bell: two-operator FM synth ----------
ML3.register({
  id: 'fm-bell', name: 'FM Bell', type: 'instrument',
  params: [
    { id: 'ratio', label: 'Mod ratio', min: 0.5, max: 8, value: 3.5, step: 0.5 },
    { id: 'index', label: 'FM index', min: 0, max: 1, value: 0.45, unit: '%' },
    { id: 'decay', label: 'Decay', min: 0.1, max: 6, value: 1.8, curve: 'exp', unit: 's' }
  ],
  create(ctx) {
    const out = ctx.createGain(); out.gain.value = 0.5;
    const p = { ratio: 3.5, index: 0.45, decay: 1.8 };
    const voices = new Map();
    let bend = 0;
    const freq = n => 440 * Math.pow(2, (n - 69) / 12);
    return {
      output: out,
      setParam(id, v) { p[id] = v; },
      noteOn(n, vel, t) {
        t = Math.max(t || 0, ctx.currentTime);
        const f = freq(n), car = ctx.createOscillator(), mod = ctx.createOscillator();
        const modGain = ctx.createGain(), amp = ctx.createGain();
        car.frequency.value = f; mod.frequency.value = f * p.ratio;
        car.detune.value = mod.detune.value = bend * 200;
        const depth = f * p.index * 12 * (0.4 + 0.6 * vel / 127);
        modGain.gain.setValueAtTime(depth, t);
        modGain.gain.setTargetAtTime(depth * 0.1, t, p.decay / 3);
        amp.gain.setValueAtTime(0, t);
        amp.gain.linearRampToValueAtTime(0.35 * vel / 127, t + 0.004);
        amp.gain.setTargetAtTime(0, t + 0.004, p.decay / 2);
        mod.connect(modGain).connect(car.frequency);
        car.connect(amp).connect(out);
        car.start(t); mod.start(t);
        const stopAt = t + p.decay * 3 + 0.2; car.stop(stopAt); mod.stop(stopAt);
        const v = { car, mod, amp };
        car.onended = () => { amp.disconnect(); if (voices.get(n) === v) voices.delete(n); };
        voices.set(n, v);
      },
      noteOff(n, t) {
        const v = voices.get(n); if (!v) return;
        t = Math.max(t || 0, ctx.currentTime);
        v.amp.gain.cancelScheduledValues(t);
        v.amp.gain.setTargetAtTime(0, t, 0.25);
      },
      allOff() { for (const v of voices.values()) { try { v.car.stop(); v.mod.stop(); } catch (e) {} } },
      bend(x) { bend = x; for (const v of voices.values()) { v.car.detune.value = v.mod.detune.value = x * 200; } }
    };
  }
});

// ---------- 2. Bitcrusher: bit-depth reduction with a dry/wet mix ----------
ML3.register({
  id: 'bitcrusher', name: 'Bitcrusher', type: 'effect',
  params: [
    { id: 'bits', label: 'Bits', min: 1, max: 16, value: 6, step: 1 },
    { id: 'mix', label: 'Mix', min: 0, max: 1, value: 0, unit: '%' }
  ],
  create(ctx) {
    const input = ctx.createGain(), output = ctx.createGain();
    const dry = ctx.createGain(), wet = ctx.createGain(), shaper = ctx.createWaveShaper();
    input.connect(dry).connect(output);
    input.connect(shaper).connect(wet).connect(output);
    const setBits = b => {
      const steps = Math.pow(2, b), n = 4096, c = new Float32Array(n);
      for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; c[i] = Math.round(x * steps / 2) / (steps / 2); }
      shaper.curve = c;
    };
    const setMix = m => { dry.gain.value = 1 - m; wet.gain.value = m; };
    setBits(6); setMix(0);
    return { input, output, setParam(id, v) { if (id === 'bits') setBits(v); else setMix(v); } };
  }
});

// ---------- 3. Chord Pads: bank B pads play chords instead of drums ----------
ML3.register({
  id: 'chord-pads', name: 'Chord Pads', type: 'controller',
  params: [
    { id: 'on', label: 'Enabled', options: ['Off', 'On'], value: 'Off' },
    { id: 'root', label: 'Key root', min: 48, max: 72, value: 60, step: 1 },
    { id: 'scale', label: 'Scale', options: ['Major', 'Minor'], value: 'Major' }
  ],
  create(ctx, api) {
    const p = { on: 'Off', root: 60, scale: 'Major' };
    const sounding = new Map();
    const SC = { Major: [0, 2, 4, 5, 7, 9, 11], Minor: [0, 2, 3, 5, 7, 8, 10] };
    const chord = degree => {
      const s = SC[p.scale], notes = [];
      for (const k of [0, 2, 4]) { const d = degree + k; notes.push(p.root + s[d % 7] + 12 * Math.floor(d / 7)); }
      return notes;
    };
    return {
      setParam(id, v) { p[id] = v; },
      onMidi(d) {
        if (p.on !== 'On') return false;
        const st = d[0] & 0xF0, ch = d[0] & 0x0F, note = d[1];
        // MiniLab 3 bank B pads: notes 44-51 on channel 10
        if (ch !== 9 || note < 44 || note > 51) return false;
        const degree = note - 44;
        if (st === 0x90 && d[2] > 0) {
          const ns = chord(degree); sounding.set(note, ns);
          ns.forEach(n => api.noteOn(n, d[2]));
          api.display('Chord Pads', api.noteName(ns[0]) + (p.scale === 'Minor' ? ' scale deg ' : ' degree ') + (degree + 1));
        } else {
          (sounding.get(note) || []).forEach(n => api.noteOff(n));
          sounding.delete(note);
        }
        return true; // swallow so the drum pad doesn't also fire
      }
    };
  }
});
