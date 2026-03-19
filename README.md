# Westmoor

A mobile-first Home Assistant dashboard built with React, TypeScript, and Tailwind CSS.

## Local Development (Demo Mode)

No Home Assistant instance required! Demo mode auto-activates when `VITE_HA_TOKEN` is not set, populating the dashboard with realistic fake entity data. All interactions (toggle lights, dim, lock/unlock, adjust thermostat) work locally.

```bash
git clone https://github.com/Emyrk/westmoor.git
cd westmoor
npm install
npm run dev        # demo mode activates automatically — open http://localhost:5173
```

The indicator in the top-right corner will show **"Demo"** when running in demo mode.

## Setup (Real Home Assistant)

```bash
cp .env.example .env
# Edit .env: set VITE_HA_URL and VITE_HA_TOKEN, remove or set VITE_DEMO_MODE=false
npm run dev
```

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `VITE_HA_URL` | — | Your Home Assistant URL (e.g. `http://homeassistant.local:8123`) |
| `VITE_HA_TOKEN` | — | A Long-Lived Access Token from your HA profile |
| `VITE_DEMO_MODE` | `true` if no token | Set to `true` to force demo mode with fake entities |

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
