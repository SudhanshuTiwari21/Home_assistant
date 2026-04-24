export type RoomId = "living_room" | "bedroom" | "kitchen";

export type LightEntity = {
  id: string;
  name: string;
  room: RoomId;
  on: boolean;
  brightness: number; // 0-100
  colorTemp: number; // 2200-6500 K
  color: string; // hex
  supportsColor: boolean;
};

export type ClimateMode = "cool" | "heat" | "auto" | "fan" | "off";

export type ClimateEntity = {
  id: string;
  name: string;
  room: RoomId;
  on: boolean;
  mode: ClimateMode;
  targetTemp: number; // celsius
  currentTemp: number;
  humidity: number;
  fanSpeed: "low" | "med" | "high" | "auto";
};

export type CameraEntity = {
  id: string;
  name: string;
  room: RoomId;
  recording: boolean;
  motion: boolean;
  online: boolean;
  // Stream is mocked with a looping placeholder image
  thumbnail: string;
};

export type SceneId = "morning" | "movie" | "focus" | "sleep" | "away";

export type Scene = {
  id: SceneId;
  name: string;
  description: string;
  iconKey: string;
};

export type WeatherState = {
  city: string;
  conditionLabel: string;
  conditionKey:
    | "clear-night"
    | "clear-day"
    | "partly-cloudy"
    | "cloudy"
    | "rain";
  tempC: number;
  feelsLikeC: number;
  high: number;
  low: number;
  humidity: number;
  wind: number;
  forecast: Array<{
    day: string;
    high: number;
    low: number;
    conditionKey: WeatherState["conditionKey"];
  }>;
};

export type EnergyPoint = {
  hour: string;
  watts: number;
};
