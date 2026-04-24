# Aurora Home - Home Assistant Dashboard (Demo)

A polished, fully-interactive **demo** of a Home Assistant style dashboard for
**Living Room**, **Bedroom** and **Kitchen** - with **lighting**, **climate**
and **camera** controls. All data is mocked, every switch / slider / button is
wired to live state, and the UI is designed to feel premium and minimal.

> Built as a working web prototype that can later be connected to a real Home
> Assistant instance via `home-assistant-js-websocket` by swapping out
> `src/store.ts`.

---

## Highlights

- **Interactive SVG floor plan** - rooms light up with the actual color of
  their bulbs, show live temperature pills, recording dots, and motion pulse.
- **9 fully designed views** with consistent navigation:
  1. **Dashboard** (landing) - floor plan, scenes, weather, security, all cameras, energy
  2. **Living Room** - large camera feed + 3 lights + climate dial
  3. **Bedroom** - camera feed + 2 lights + climate dial
  4. **Kitchen** - camera feed + 2 lights + climate dial
  5. **Lights** - all rooms with quick room filter tabs
  6. **Climate** - all thermostats + average summary
  7. **Cameras** - Focus mode + Grid mode for 3 live feeds
  8. **Energy** - daily total, peak hour, cost estimate, top consumers
  9. **Settings** - integration list + theme + hand-off note
- **Custom cards built from scratch** (no third-party UI kit):
  - Light card with brightness slider, warm/cool color temp slider, and a 10-color swatch picker
  - Climate card with circular target dial, mode chips (Cool / Heat / Auto / Fan) and fan speed selector
  - Camera card with REC pill, motion alert, scanlines, vignette, mic / volume / fullscreen controls
  - Weather card with 5-day forecast strip
  - Energy card with sparkline chart (pure SVG)
  - Security card with one-click arm/disarm
- **5 quick-mood scenes** that cascade across all rooms in one click:
  Good Morning · Movie Night · Focus · Sleep · Away
- **Live ambient ticker** - temperatures drift toward target and motion events
  fire periodically, so the dashboard feels alive even without a backend.
- **Persistent sidebar** with grouped sections (Rooms / Devices / Insights),
  active state, and live counts of lights / climate / cameras.
- **Dark "Aurora" theme** - glass cards, soft radial gradients, dotted texture,
  custom font (Plus Jakarta Sans + Inter), no defaults left behind.

---

## Run it

```bash
npm install
npm run dev
# open http://localhost:5173
```

Production build:

```bash
npm run build
npm run preview
```

The whole app is **client-side only** with no environment variables.

---

## Stack

| Concern   | Choice                     |
| --------- | -------------------------- |
| Build     | Vite 8 + React 19 + TS     |
| Styling   | Tailwind CSS v3 + custom design tokens |
| State     | Zustand (single store)     |
| Animation | Framer Motion              |
| Routing   | React Router v7            |
| Icons     | lucide-react               |

---

## Project layout

```
src/
├── App.tsx              # Routes
├── main.tsx             # Boot + ambient ticker
├── index.css            # Theme tokens + glass / slider styles
├── types.ts             # Entity types (Light, Climate, Camera, Scene, Weather)
├── store.ts             # Zustand store, mock data, scene logic, ticker
├── components/
│   ├── AppShell.tsx     # Sidebar + header + page chrome
│   ├── HeaderClock.tsx  # Live clock pill in header
│   ├── FloorPlan.tsx    # SVG floor plan that reads from store
│   ├── LightCard.tsx    # Brightness + color temp + swatch
│   ├── ClimateCard.tsx  # Radial target dial + modes + fan
│   ├── CameraCard.tsx   # Live image + REC + motion + controls
│   ├── SceneRail.tsx    # 5 scenes
│   ├── WeatherCard.tsx
│   ├── EnergyCard.tsx
│   ├── SecurityCard.tsx
│   ├── SectionHeader.tsx
│   └── RoomHeader.tsx
└── views/
    ├── Dashboard.tsx    # Landing - floor plan + scenes + cards
    ├── _RoomView.tsx    # Shared room layout
    ├── LivingRoom.tsx   # → _RoomView("living_room")
    ├── Bedroom.tsx
    ├── Kitchen.tsx
    ├── Lights.tsx       # All lights with room tabs
    ├── Climate.tsx
    ├── Cameras.tsx
    ├── Energy.tsx
    └── Settings.tsx
```

---

## Hand-off note (where things live)

Because this is a demo, there is no `configuration.yaml`. The equivalent of
HA entities, integrations and automations all live in **`src/store.ts`**:

- **Entities** - `initialLights`, `initialClimate`, `initialCameras`
  (each one has a stable `id` like `light.living_main` to mirror HA's
  entity naming convention).
- **Integrations** - In a real HA install, these would be configured via
  the UI: *Settings → Devices & Services* (or in `configuration.yaml`).
  The demo lists them on the Settings page (`src/views/Settings.tsx`):
  Hue / Zigbee2MQTT, Generic Thermostat, Generic Camera, Open-Meteo.
- **Scenes / automations** - The `applyScene` action is the equivalent of an
  HA `scene` block. Each scene cascades changes across lights, climate and
  cameras, just like a YAML scene would.
- **Service calls** - `toggleLight`, `setBrightness`, `setColorTemp`,
  `setColor`, `toggleClimate`, `setClimateMode`, `setTargetTemp`,
  `setFanSpeed`, `toggleCameraRecording`, `applyScene` are the demo
  equivalents of `light.turn_on`, `climate.set_temperature` etc.
- **Theme** - Tailwind tokens in `tailwind.config.js`, glass + slider
  styles in `src/index.css`.

To wire this UI to a real Home Assistant instance, replace the implementation
of these actions with `hass.callService(...)` calls from
`home-assistant-js-websocket` and feed the entity arrays from
`hass.connection.subscribeEntities(...)`. The component layer doesn't need
to change.
