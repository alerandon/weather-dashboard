import type { IFilters } from "@/types/filters";

export const VISUAL_CROSSING_API_KEY =
  process.env.VISUAL_CROSSING_API_KEY ?? "";
export const VISUAL_CROSSING_API_URL =
  "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline";

export const DEFAULT_FILTERS: IFilters = {
  location: "London, UK",
  date1: "2025-09-01",
  date2: "2025-09-30",
  dimension: "temp",
};

export const DIMENSIONS = [
  { value: "temp", label: "Temperature" },
  { value: "humidity", label: "Humidity" },
  { value: "windspeed", label: "Wind Speed" },
] as const;
