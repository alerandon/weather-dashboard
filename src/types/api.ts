export interface IWeatherLog {
  datetime: string;
  datetimeEpoch: number;
  temp: number;
  humidity: number;
  windspeed: number;
  conditions: string;
  icon: string;
  [key: string]: any;
}

export interface IWeatherApiResponse {
  queryCost: number;
  latitude: number;
  longitude: number;
  resolvedAddress: string;
  address: string;
  timezone: string;
  tzoffset: number;
  days: IWeatherLog[];
  [key: string]: any;
}
