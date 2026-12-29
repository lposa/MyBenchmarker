// Two-letter country codes, as the API expects them in `?region=`.
export const REGIONS = [
  { value: "US", label: "United States" },
  { value: "GB", label: "United Kingdom" },
  { value: "DE", label: "Germany" },
] as const;

export type Region = (typeof REGIONS)[number]["value"];

export const DEFAULT_REGION: Region = "US";
