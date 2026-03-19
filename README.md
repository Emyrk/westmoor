# Westmoor

A mobile-first Home Assistant dashboard built with React, TypeScript, and Tailwind CSS.

## Setup

```bash
git clone https://github.com/Emyrk/westmoor.git
cd westmoor
npm install
cp .env.example .env
# Edit .env with your Home Assistant URL and Long-Lived Access Token
npm run dev
```

## Environment Variables

| Variable | Description |
|---|---|
| `VITE_HA_URL` | Your Home Assistant URL (e.g. `http://homeassistant.local:8123`) |
| `VITE_HA_TOKEN` | A Long-Lived Access Token from your HA profile |

## Build & Deploy

```bash
npm run build
```

The output in `dist/` can be served as a static site or deployed as a Home Assistant custom panel.

## Features

- **Lights** — Toggle lights, adjust brightness
- **Climate** — View and adjust thermostats
- **Weather** — Current conditions and forecast
- **Security** — Lock/unlock doors, view motion/door/window sensors
- **Reminders** — Configurable recurring reminder countdowns
