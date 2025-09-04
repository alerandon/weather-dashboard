import type { IWeatherApiResponse } from "@/types/api";

export interface IWeatherParams {
  location: string;
  date1: string;
  date2: string;
}

export const getWeatherData = async (
  params: IWeatherParams,
): Promise<IWeatherApiResponse> => {
  const { location, date1, date2 } = params;
  const response = await fetch(
    `/api/weather?location=${location}&date1=${date1}&date2=${date2}`,
  );

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || "Failed to fetch weather data");
  }

  const responseData = await response.json();
  return responseData.data;
};
