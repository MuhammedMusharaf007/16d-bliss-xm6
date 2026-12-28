# Sanctuary — 16D Spatial Sound for Sony WH-1000XM6

A serene, full-viewport, 100% procedural Web Audio API 16-dimensional HRTF binaural natural soundscape calibrated specifically for **Sony WH-1000XM6** over-ear headphones.

**Live App (GitHub Pages):** https://muhammedmusharaf007.github.io/16d-bliss-xm6/

## Experience & Design

Built as a calm, atmospheric natural sanctuary (`index.html`, `styles.css`, `app.js` — zero build step, zero CSS frameworks):

- **Five Living Biomes** — *Emerald Rainforest*, *Midnight Monsoon*, *Himalayan Dawn Mist*, *Bioluminescent Cove*, and *Deep Theta Bliss*, each with painterly atmospheric backdrops (canopy sunlight shafts, silken rain threads, drifting mountain mist, luminous tide waves, and breathing candle-amber blooms).
- **16 Spatial Natural Layers** — dimensions 1–15 orbit gently in 3D spherical coordinates via native Web Audio `PannerNode` (`panningModel: 'HRTF'`) with dynamic distance air-absorption filtering and a custom 3.2 s stereo woodland convolution reverb; dimension 16 delivers a phase-pure stereo binaural drift core. Drag the sky to turn your head live, or tap a luminous presence to focus or mute it.
- **Frosted-Glass Drawers & Stillness Mode** — open **Layers** to sculpt individual sounds, **Tuning** for Atmosphere, Sony WH-1000XM6 voicing, *Twilight / Daylight Mist* mode, sleep fade timer, and 20 s lossless 48 kHz WAV export — or enter **Stillness Mode** (`Z`) to fade away all chrome.

## The 16 Natural Dimensions

| Realm | Dimensions |
| --- | --- |
| **Water & Sky** | Canopy Silk Rain · Forest Brook · Dewdrop Plinks · Ocean Horizon Swell |
| **Air & Earth** | Alpine Pine Breeze · Velvet Leaf Rustle · Distant Valley Thunder · Deep Earth Warmth |
| **Woodland** | Dawn Songbirds · Twilight Crickets · Woodland Owl & Dove · Fluttering Wings |
| **Harmonics** | Tibetan Singing Bowls · Bamboo & Cedar Chimes · Harmonic Halo · Binaural Bliss Drift |

## Sony WH-1000XM6 Voicing & Listening Ritual

The default **XM6 Open-Air** profile gently opens the WH-1000XM6's measured +5 dB warm mid-bass boost and closed-back acoustics for natural out-of-head space:

- `46 Hz` Low Shelf: `+1.4 dB`
- `165 Hz` Peaking (`Q 0.72`): `-3.4 dB`
- `2.8 kHz` Peaking (`Q 1.0`): `+1.6 dB`
- `8.2 kHz` High Shelf: `+2.4 dB`

Recommended headphone settings:
1. **Noise Cancelling (ANC):** **On** — reveals quiet rain tails and distant woodland reflections.
2. **Sony | Sound Connect App EQ:** **Flat / Off** (or pick **Reference Flat** inside Tuning if keeping custom app EQ).
3. **360 Reality Audio Upmix & Clear Bass:** **Off** — preserves pure native Web Audio HRTF imaging.
4. **Connection:** **LDAC (990 kbps)** or **3.5 mm cable powered on**, around 45–60% volume.

## Shortcuts

- `Space` — Play / Pause immersion
- `Z` — Toggle Stillness Mode
- `R` / double-click sky — Reset head orientation
- `Esc` — Close drawer or exit Stillness
