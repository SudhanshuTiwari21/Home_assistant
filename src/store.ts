import { create } from "zustand";
import type {
  CameraEntity,
  ClimateEntity,
  ClimateMode,
  EnergyPoint,
  LightEntity,
  RoomId,
  Scene,
  WeatherState,
} from "./types";

const ROOMS: Record<RoomId, { id: RoomId; name: string; emoji: string }> = {
  living_room: { id: "living_room", name: "Living Room", emoji: "Sofa" },
  bedroom: { id: "bedroom", name: "Bedroom", emoji: "Bed" },
  kitchen: { id: "kitchen", name: "Kitchen", emoji: "Kitchen" },
};

const initialLights: LightEntity[] = [
  {
    id: "light.living_main",
    name: "Main Ceiling",
    room: "living_room",
    on: true,
    brightness: 72,
    colorTemp: 3200,
    color: "#ffd9a8",
    supportsColor: true,
  },
  {
    id: "light.living_lamp",
    name: "Floor Lamp",
    room: "living_room",
    on: true,
    brightness: 45,
    colorTemp: 2700,
    color: "#ffb86b",
    supportsColor: true,
  },
  {
    id: "light.living_tv_strip",
    name: "TV Backlight",
    room: "living_room",
    on: true,
    brightness: 60,
    colorTemp: 4000,
    color: "#5093ff",
    supportsColor: true,
  },
  {
    id: "light.bedroom_main",
    name: "Bedroom Ceiling",
    room: "bedroom",
    on: false,
    brightness: 30,
    colorTemp: 2700,
    color: "#ffcfa0",
    supportsColor: true,
  },
  {
    id: "light.bedroom_bed",
    name: "Bedside",
    room: "bedroom",
    on: true,
    brightness: 18,
    colorTemp: 2400,
    color: "#ff9a3d",
    supportsColor: true,
  },
  {
    id: "light.kitchen_main",
    name: "Kitchen Ceiling",
    room: "kitchen",
    on: true,
    brightness: 90,
    colorTemp: 4500,
    color: "#ffffff",
    supportsColor: false,
  },
  {
    id: "light.kitchen_under",
    name: "Under Cabinet",
    room: "kitchen",
    on: true,
    brightness: 65,
    colorTemp: 4000,
    color: "#fff3d6",
    supportsColor: true,
  },
];

const initialClimate: ClimateEntity[] = [
  {
    id: "climate.living_ac",
    name: "Living Room AC",
    room: "living_room",
    on: true,
    mode: "cool",
    targetTemp: 22,
    currentTemp: 23.4,
    humidity: 48,
    fanSpeed: "auto",
  },
  {
    id: "climate.bedroom_ac",
    name: "Bedroom AC",
    room: "bedroom",
    on: true,
    mode: "auto",
    targetTemp: 21,
    currentTemp: 22.1,
    humidity: 52,
    fanSpeed: "low",
  },
  {
    id: "climate.kitchen_vent",
    name: "Kitchen Climate",
    room: "kitchen",
    on: false,
    mode: "fan",
    targetTemp: 24,
    currentTemp: 24.6,
    humidity: 41,
    fanSpeed: "med",
  },
];

const initialCameras: CameraEntity[] = [
  {
    id: "camera.living_front",
    name: "Living Room Cam",
    room: "living_room",
    recording: true,
    motion: false,
    online: true,
    thumbnail:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=70",
  },
  {
    id: "camera.bedroom_cam",
    name: "Bedroom Cam",
    room: "bedroom",
    recording: false,
    motion: false,
    online: true,
    thumbnail:
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=70",
  },
  {
    id: "camera.kitchen_cam",
    name: "Kitchen Cam",
    room: "kitchen",
    recording: true,
    motion: true,
    online: true,
    thumbnail:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=70",
  },
];

const SCENES: Scene[] = [
  {
    id: "morning",
    name: "Good Morning",
    description: "Warm lights, AC at 22°C, kitchen on",
    iconKey: "sunrise",
  },
  {
    id: "movie",
    name: "Movie Night",
    description: "Dim TV backlight, lamp 20%, AC quiet",
    iconKey: "film",
  },
  {
    id: "focus",
    name: "Focus",
    description: "Cool 4500K lights, AC 21°C",
    iconKey: "target",
  },
  {
    id: "sleep",
    name: "Sleep",
    description: "All off, bedside 5%, AC 20°C",
    iconKey: "moon",
  },
  {
    id: "away",
    name: "Away",
    description: "All off, cameras armed, AC eco",
    iconKey: "shield",
  },
];

const initialWeather: WeatherState = {
  city: "Bengaluru",
  conditionLabel: "Partly Cloudy",
  conditionKey: "partly-cloudy",
  tempC: 27,
  feelsLikeC: 29,
  high: 30,
  low: 22,
  humidity: 58,
  wind: 11,
  forecast: [
    { day: "Sat", high: 30, low: 22, conditionKey: "partly-cloudy" },
    { day: "Sun", high: 31, low: 23, conditionKey: "clear-day" },
    { day: "Mon", high: 28, low: 22, conditionKey: "rain" },
    { day: "Tue", high: 29, low: 21, conditionKey: "cloudy" },
    { day: "Wed", high: 30, low: 22, conditionKey: "clear-day" },
  ],
};

const initialEnergy: EnergyPoint[] = Array.from({ length: 24 }).map((_, i) => {
  const base = 220 + Math.sin((i / 24) * Math.PI * 2) * 80;
  const noise = (Math.sin(i * 1.7) + Math.cos(i * 0.6)) * 40;
  return {
    hour: `${String(i).padStart(2, "0")}:00`,
    watts: Math.max(80, Math.round(base + noise + (i > 17 && i < 23 ? 200 : 0))),
  };
});

type Store = {
  rooms: typeof ROOMS;
  scenes: Scene[];
  lights: LightEntity[];
  climate: ClimateEntity[];
  cameras: CameraEntity[];
  weather: WeatherState;
  energy: EnergyPoint[];
  activeScene: Scene["id"] | null;
  alarmArmed: boolean;
  toggleLight: (id: string) => void;
  setBrightness: (id: string, value: number) => void;
  setColor: (id: string, color: string) => void;
  setColorTemp: (id: string, k: number) => void;
  toggleAllInRoom: (room: RoomId, on: boolean) => void;
  toggleClimate: (id: string) => void;
  setClimateMode: (id: string, mode: ClimateMode) => void;
  setTargetTemp: (id: string, t: number) => void;
  setFanSpeed: (id: string, fs: ClimateEntity["fanSpeed"]) => void;
  toggleCameraRecording: (id: string) => void;
  applyScene: (id: Scene["id"]) => void;
  setAlarm: (on: boolean) => void;
};

export const useHA = create<Store>((set, get) => ({
  rooms: ROOMS,
  scenes: SCENES,
  lights: initialLights,
  climate: initialClimate,
  cameras: initialCameras,
  weather: initialWeather,
  energy: initialEnergy,
  activeScene: null,
  alarmArmed: false,
  toggleLight: (id) =>
    set((s) => ({
      lights: s.lights.map((l) => (l.id === id ? { ...l, on: !l.on } : l)),
    })),
  setBrightness: (id, value) =>
    set((s) => ({
      lights: s.lights.map((l) =>
        l.id === id
          ? { ...l, brightness: Math.max(0, Math.min(100, value)), on: value > 0 }
          : l
      ),
    })),
  setColor: (id, color) =>
    set((s) => ({
      lights: s.lights.map((l) => (l.id === id ? { ...l, color } : l)),
    })),
  setColorTemp: (id, k) =>
    set((s) => ({
      lights: s.lights.map((l) =>
        l.id === id ? { ...l, colorTemp: k } : l
      ),
    })),
  toggleAllInRoom: (room, on) =>
    set((s) => ({
      lights: s.lights.map((l) =>
        l.room === room ? { ...l, on } : l
      ),
    })),
  toggleClimate: (id) =>
    set((s) => ({
      climate: s.climate.map((c) =>
        c.id === id
          ? { ...c, on: !c.on, mode: !c.on ? c.mode === "off" ? "auto" : c.mode : "off" }
          : c
      ),
    })),
  setClimateMode: (id, mode) =>
    set((s) => ({
      climate: s.climate.map((c) =>
        c.id === id ? { ...c, mode, on: mode !== "off" } : c
      ),
    })),
  setTargetTemp: (id, t) =>
    set((s) => ({
      climate: s.climate.map((c) =>
        c.id === id ? { ...c, targetTemp: Math.max(16, Math.min(30, t)) } : c
      ),
    })),
  setFanSpeed: (id, fs) =>
    set((s) => ({
      climate: s.climate.map((c) => (c.id === id ? { ...c, fanSpeed: fs } : c)),
    })),
  toggleCameraRecording: (id) =>
    set((s) => ({
      cameras: s.cameras.map((c) =>
        c.id === id ? { ...c, recording: !c.recording } : c
      ),
    })),
  applyScene: (id) => {
    const s = get();
    let lights = [...s.lights];
    let climate = [...s.climate];
    let cameras = [...s.cameras];
    let alarm = s.alarmArmed;

    switch (id) {
      case "morning":
        lights = lights.map((l) => ({
          ...l,
          on: true,
          brightness: l.room === "bedroom" ? 40 : 80,
          colorTemp: 3200,
        }));
        climate = climate.map((c) => ({ ...c, on: true, mode: "auto", targetTemp: 22 }));
        alarm = false;
        break;
      case "movie":
        lights = lights.map((l) => ({
          ...l,
          on: l.id === "light.living_lamp" || l.id === "light.living_tv_strip",
          brightness:
            l.id === "light.living_lamp" ? 20 : l.id === "light.living_tv_strip" ? 70 : 0,
          color: l.id === "light.living_tv_strip" ? "#5093ff" : l.color,
        }));
        climate = climate.map((c) =>
          c.room === "living_room" ? { ...c, on: true, mode: "cool", targetTemp: 23, fanSpeed: "low" } : c
        );
        break;
      case "focus":
        lights = lights.map((l) => ({
          ...l,
          on: true,
          brightness: 90,
          colorTemp: 4500,
          color: "#ffffff",
        }));
        climate = climate.map((c) => ({ ...c, on: true, mode: "cool", targetTemp: 21 }));
        break;
      case "sleep":
        lights = lights.map((l) => ({
          ...l,
          on: l.id === "light.bedroom_bed",
          brightness: l.id === "light.bedroom_bed" ? 5 : 0,
        }));
        climate = climate.map((c) => ({ ...c, on: true, mode: "cool", targetTemp: 20 }));
        break;
      case "away":
        lights = lights.map((l) => ({ ...l, on: false, brightness: 0 }));
        climate = climate.map((c) => ({ ...c, on: true, mode: "auto", targetTemp: 26 }));
        cameras = cameras.map((c) => ({ ...c, recording: true }));
        alarm = true;
        break;
    }
    set({ lights, climate, cameras, alarmArmed: alarm, activeScene: id });
  },
  setAlarm: (on) => set({ alarmArmed: on }),
}));

// Lightweight ambient ticker so values feel alive
export function startAmbientTicker() {
  setInterval(() => {
    useHA.setState((s) => ({
      climate: s.climate.map((c) => ({
        ...c,
        currentTemp: +(
          c.currentTemp +
          (c.targetTemp - c.currentTemp) * 0.06 +
          (Math.random() - 0.5) * 0.08
        ).toFixed(1),
      })),
      cameras: s.cameras.map((cam) => ({
        ...cam,
        motion:
          cam.id === "camera.kitchen_cam"
            ? Math.random() > 0.85
            : Math.random() > 0.97 && cam.recording,
      })),
    }));
  }, 2500);
}
