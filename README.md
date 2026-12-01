# POL4NSKI — DJ · Producer · Sound Architect

Official presentation website and music session archive for **Pol4nski**, built for **Netlify** with **Netlify Blobs**, **Netlify Functions**, and **Netlify Forms**.

## Features

- **Dark Club / Techno Editorial Design** — Custom artwork, responsive typography (`Syne`, `Inter`, `JetBrains Mono`), and a persistent bottom DJ playback deck.
- **Direct Long-Form Audio Uploads (Netlify Blobs)** — Split-chunk upload engine (2 MB chunks) + HTTP `206 Partial Content` byte-range streaming so full 2-hour+ MP3/WAV/M4A/OGG sets upload cleanly and seek instantaneously without hitting serverless payload limits.
- **External Embed Support** — Publish SoundCloud, Mixcloud, or YouTube mixes alongside direct audio files.
- **Live Frequency Visualizer & Signal Check** — Real-time Web Audio API spectrum visualizer on the audio deck, plus a built-in procedural 136 BPM modular test loop.
- **Protected Studio Admin Console** — Passcode-gated drawer backed by HMAC-SHA256 signed `HttpOnly` session cookies and the `ADMIN_PASSWORD` environment variable.
- **Booking Dispatch** — Integrated Netlify Forms booking inquiry form with honeypot spam protection.

## Configuration

Set the following environment variable in **Netlify Dashboard → Project configuration → Environment variables** (marked as Secret, scoped to Functions):

| Variable | Description |
| --- | --- |
| `ADMIN_PASSWORD` | Passcode used to unlock the Studio Admin Console to upload or delete sessions. |

## Project Structure

```text
pol4nski-site/
├── public/                 # Static frontend (publish directory)
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   ├── favicon.svg
│   └── images/
├── netlify/
│   ├── functions/          # TypeScript serverless API endpoints
│   │   ├── auth.mts
│   │   ├── sessions.mts
│   │   ├── upload-chunk.mts
│   │   ├── upload-cover.mts
│   │   └── media.mts
│   └── lib/                # Shared auth, types, and embed parsers
├── netlify.toml
└── package.json
```
