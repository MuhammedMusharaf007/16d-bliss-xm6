# 16D Pure Bliss Sanctuary — Sony WH-1000XM6

A zero-dependency, 100% procedural Web Audio API 16-dimensional HRTF binaural natural soundscape calibrated specifically for **Sony WH-1000XM6** over-ear headphones.

**Live App (GitHub Pages):** https://muhammedmusharaf007.github.io/16d-bliss-xm6/

## Highlights

- **16 Independent Acoustic Dimensions** across 4 natural realms — dimensions 1–15 orbit smoothly in 3D spherical coordinates via native Web Audio `PannerNode` (`panningModel: 'HRTF'`) with dynamic distance air-absorption filtering and a custom 3.2 s stereo woodland convolution reverb; dimension 16 delivers a phase-pure stereo binaural drift core.
- **Interactive 3D Soundstage Visualizer** — drag anywhere on the sphere to rotate your virtual head orientation live in 3D audio, tap any orbiting orb to inspect/solo/mute it, or switch to **Zen Mode**.
- **Sony WH-1000XM6 Acoustic Calibration** — 4-band phase-coherent voicing with a live magnitude response curve (`XM6 Open-Air`, `Velvet Warmth`, and `Reference Flat`).
- **5 Curated Sanctuary Presets** — *Emerald Rainforest*, *Midnight Monsoon*, *Himalayan Dawn Mist*, *Bioluminescent Cove*, and *Deep Theta Bliss*.
- **Session Tools** — 432 Hz / 440 Hz tuning toggle, sleep fade timer (`15m` / `30m` / `60m`), Dark/Light theme toggle, and one-click **20 s Lossless 48 kHz 16-bit PCM Stereo HRTF WAV** export rendered offline.

## The 16 Natural Dimensions

| Realm | Dimensions |
| --- | --- |
| **Water & Sky** | `01` Canopy Silk Rain · `02` Forest Brook & Pebbles · `03` Dewdrop Leaf Plinks · `04` Ocean Horizon Swell |
| **Air & Earth** | `05` Alpine Pine Breeze · `06` Velvet Leaf Rustle · `07` Distant Valley Thunder · `08` Deep Earth Sub-Resonance |
| **Living Woodland** | `09` Dawn Chorus Songbirds · `10` Twilight Meadow Crickets · `11` Woodland Owl & Dove Coo · `12` Fluttering Wings & Air |
| **Harmonic Bliss** | `13` Tibetan Singing Bowls · `14` Bamboo & Cedar Chimes · `15` Crystalline Harmonic Halo · `16` Binaural Bliss Drift |

## Sony WH-1000XM6 Acoustic Calibration & Optimal Setup

The built-in **XM6 Open-Air** profile counteracts the WH-1000XM6's measured +5 dB warm mid-bass boost and closed-back cup acoustics to open up 3D externalization:

- `46 Hz` Low Shelf: `+1.4 dB` (tactile deep sub-bass)
- `165 Hz` Peaking (`Q 0.72`): `-3.4 dB` (clears closed-back mid-bass veil)
- `2.8 kHz` Peaking (`Q 1.0`): `+1.6 dB` (crisp water, chimes, and birdsong detail)
- `8.2 kHz` High Shelf: `+2.4 dB` (airy HRTF pinna cue sparkle)

Recommended settings on your Sony WH-1000XM6:
1. **Active Noise Cancelling (ANC):** **ON** — pitch-black noise floor reveals subtle woodland reverb tails.
2. **Sony | Sound Connect App EQ:** **OFF / Flat** (or switch the app to **Reference Flat** if keeping your own custom EQ).
3. **360 Reality Audio Upmix / Cinema / Clear Bass:** **OFF** — prevents double-spatialization phase smearing against native Web Audio HRTF.
4. **Connection:** **LDAC (990 kbps)** or **3.5 mm cable powered ON** for full 4 Hz–40 kHz resolution at 45–60% volume.

## Usage & Keyboard Shortcuts

No build step or server required — visit the GitHub Pages site or open `index.html` directly in any modern browser.

- `Space` — Play / Pause immersion
- `Z` — Toggle Zen Mode
- `R` — Reset head orientation
