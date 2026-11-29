# MiniLab 3 Studio

A browser workstation built around the **Arturia MiniLab 3**. It runs entirely on your computer: no install, no account, no server.

**Open it:** https://ryuko2.github.io/minilab3-studio/ in Chrome or Edge, plug in the MiniLab 3, click **Start audio engine** and allow MIDI.

You can also download `index.html` and open it straight from your disk.

## FL Studio style tools

- **Piano roll** on every take (Song › Piano roll): draw, move, resize and delete notes, snap, a velocity lane, scale highlighting and lock, chord stamps, and Quantize, Humanize, Strum, Legato, Chop, octave and Undo tools. Ctrl+A, arrows, Delete and Ctrl+Z work too.
- **Step velocity** (graph editor) under the Sequencer: drag each drum step's level.
- **Mixer**: a strip for drums, live keys, every take and every vocal, plus master, with volume, pan, mute, solo and meters.

## Synth engine and MIDI songs

- **Richer synth:** 10 wave shapes (including pulse, organ, reed, vocal), unison up to 7 voices with stereo spread, sub oscillator, noise, saturation, five filter types including a 24 dB low pass, FM for bells and electric pianos, and a pitch envelope for 808 drops and zaps. The genre presets use them, so each style has its own character.
- **Import MIDI songs:** Song › Import MIDI song, or drop a .mid file on the page. Each part becomes a take; drums play on the pads, and Real instruments downloads the matching General MIDI sound for each part. Use files you have the right to use.

## Genre packs

22 genres, each with a starter beat, tempo, swing, effects, drum tuning, three built-in synth sounds (no download) and a set of real instruments to download: Trap, Hip hop (boom bap), Lo-fi, R&B / Soul, Reggaeton, Regional mexicano, Cumbia, Salsa / Latin, Pop, House, Techno, Drum & Bass, EDM, Rock, Funk / Disco, Jazz, Cinematic, Ambient, Afrobeats, Video game, Country / Folk and Classical. Find them in Sounds, or as quick chips on the Now screen on your phone.

## Sounds, DAWs and offline

- **Sounds**: download any of the 128 General MIDI instruments from the Fluid R3 (CC BY 3.0), Musyng Kite or FatBoy (both CC BY-SA 3.0) soundfonts, rendered by [gleitz/midi-js-soundfonts](https://github.com/gleitz/midi-js-soundfonts). They are stored in the browser and work offline.
- **DAWs**: pick the DAWs you use (30 listed, including phone and browser apps, with official download links and MiniLab 3 setup steps) and export your song as a multi-track MIDI file, the current pattern as MIDI, or vocal tracks as WAV.
- **Plugins › Save all for offline** keeps every free Web Audio Module on the device.

## iPhone and iPad

Safari and every other iPhone browser lack Web MIDI, so a plain browser can't hear the MiniLab. The app still runs there with its on-screen pads, keys and knobs, and you can add it to your Home Screen to use it full screen.

To play it **from the MiniLab 3 on an iPhone**:

1. Install a free Web MIDI browser app from the App Store, such as **MIDIWeb Browser** or **Web MIDI Browser**.
2. Connect the MiniLab 3. On iPhone 15 or later, use a USB-C to USB-C cable. On older Lightning iPhones, use Apple's Lightning to USB 3 Camera Adapter, with a charger plugged into it if the MiniLab doesn't power on.
3. Open https://ryuko2.github.io/minilab3-studio/ inside that app, tap **Start audio engine**, and tap the rescan button (↻) if the MiniLab isn't listed.
4. Turn off silent mode if you hear nothing.

## What it does

| Area | Features |
|---|---|
| Keys | 2-oscillator synth with filter, envelope, LFO, glide, 8 presets. Pitch strip, mod strip (vibrato) and key aftertouch (filter) |
| Pads | 16 pads (banks A and B) with a built-in drum kit. Drop any audio file on a pad to load it. Level, tune, pan, choke groups |
| Sequencer | 16 x 16 step grid with accents, swing, pattern length, live pad recording |
| Arpeggiator | Up, down, up/down, random, as played, chord. Rates 1/4 to 1/32, octaves, gate, latch |
| FX | Drive, delay, reverb (load your own impulse response), master tone, plugin inserts |
| Library | Upload WAV, MP3, OGG, FLAC, M4A. Play any sample chromatically across the keys |
| Mapping | Factory mappings for both the Arturia/User and DAW programs, plus MIDI Learn for any parameter or action |
| Plugins | Install JavaScript instruments, effects and MIDI controller scripts. Built-in editor |
| Recorder | Records the master output, exports WAV, sends takes back to the library as samples |
| Monitor | Live, decoded MIDI monitor that names the MiniLab control each message came from |
| Quest | The tutorial as a game: 14 levels in 5 worlds, from first notes to releasing a song. Goals tick off automatically from what you play on the MiniLab (even Hold, chord mode and the arp), with XP, ranks and level-ups |
| Layouts | Detects phone or computer. Computer: larger controller and a Studio view with every control at once. Phone: essentials only, a Now screen with a big live display, quick switches and what each MiniLab control does; touch controls hidden until you tap the controller icon. Override in Settings |
| Song | 8 drum patterns (A to H), bar by bar arrangement, recorded keyboard takes that keep their own sound, metronome, quantize, bounce to WAV |
| Voice | Record your voice or vocals over your song, trim, pitch, reverse, Robot / Telephone / Lo-fi / Distortion / Echo / Cathedral / Choir effects, chop to pads, live voice effects |
| Free plugins | One-click library of 38 free open-source Web Audio Modules (4 instruments, 34 effects) from webaudiomodules.com, with their own editor panels |
| Your sounds | Upload audio to any pad, drag and drop, record samples from the microphone, play any sample across the keys |
| Hardware sync | Optional: parameter names on the MiniLab 3 screen and pad colors (DAW program, SysEx) |

Everything autosaves in the browser. Export a project file from Settings to back up samples, plugins, mappings and patterns.

## MiniLab 3 controls

| Control | Default action |
|---|---|
| Knobs 1 to 8 | Cutoff, resonance, filter env, vibrato, reverb mix, delay mix, drive, glide |
| Faders 1 to 4 | Attack, decay, sustain, release |
| Main encoder | Browse presets. Shift + turn: tempo |
| Encoder click | Arpeggiator on/off. Shift + click: cycle key instrument |
| Shift + Pads 4 to 8 | Sequencer record arm, stop, play, audio record, tap tempo |
| Pads | Notes 36 to 51 on channel 10 |

CC numbers: knobs 74, 71, 76, 77, 93, 18, 19, 16 and faders 82, 83, 85, 17 (Arturia/User program); knobs 86, 87, 89, 90, 110, 111, 116, 117 and faders 14, 15, 30, 31 (DAW program). Encoder CC 28/29, click CC 118/119.

Computer keyboard: `A` to `;` play notes, `Z` / `X` change octave, `1` to `8` hit pads, space plays the sequencer.

## Plugins

**Free plugin library**: Plugins tab › Browse free plugin library, or Install all compatible. These are open-source [Web Audio Modules](https://www.webaudiomodules.com/community) loaded from webaudiomodules.com (internet required). Instruments appear in Keys play; effects are added to FX inserts switched off, so turn on the ones you want.

**Your own plugins**: 
A plugin is a `.js` file that calls `ML3.register({...})`. See [`plugins/example-plugins.js`](plugins/example-plugins.js) for an FM synth, a bitcrusher and a chord-pads controller, and the Guide tab in the app for the full API.

Plugins run with full access to the page, so only install code you trust. Browsers cannot load VST, AU or AAX plugins; record their sound in your DAW and import the audio as a sample instead.

## Notes

- MIDI needs Web MIDI: Chrome, Edge, Opera, other Chromium browsers and Chrome on Android. Firefox works with its Web MIDI permission enabled. Safari and iPhone browsers need a Web MIDI browser app (see above).
- Hardware sync uses community-documented SysEx messages, not an official Arturia spec, and may change with firmware updates.
- Not affiliated with or endorsed by Arturia. MiniLab is a trademark of Arturia.
