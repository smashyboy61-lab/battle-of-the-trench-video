# Battle of the Trench - Animated Video

Premium motion-comic style animated video about the Battle of the Trench (Ghazwat al-Khandaq).

## Specs
- Duration: 173 seconds
- Resolution: 1080x1920 (9:16)
- Frame rate: 30 fps CFR
- Format: H.264 High yuv420p + AAC 48kHz stereo

## Features
- Layered paper-cutout depth with halftone and ink texture
- Articulated walk and sword animation
- Detailed trench, Medina skyline, and confederate camp
- Aniconic Prophet Muhammad (PBUH) depiction (calligraphy only)
- Bilingual subtitles (Arabic + English)
- Dialogue bubbles with speaker attribution

## How to Render
1. Install dependencies: bun, hyperframes, ffmpeg
2. Place audio files in `projects/trench-sample/assets/audio/`
3. Run: `cd projects/trench-sample && bash render.sh`

## Project Structure
- `engine.js` - Art engine (canvas 2D, paper-cutout layers, halftone + ink)
- `index.html` - Shots, cues, bubbles, subtitles, title, end card
- `gen-captions.mjs` - Generate SRT/VTT caption sidecars
- `gen-timeline.mjs` - Generate timeline.json
- `render.sh` - One-command render + remux

## Aniconic Rules
- Prophet Muhammad (PBUH) is never depicted as a figure
- Only calligraphy "مُحَمَّد ﷺ" + green banner + light column
- Companions shown as faceless glowing heads
- No gore or blood; stylized motion-comic action only
