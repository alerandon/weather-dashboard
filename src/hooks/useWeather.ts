import { useCallback, useEffect, useState } from "react";
import type { IWeatherApiResponse } from "@/types/api";
import {
  getWeatherData,
  type IWeatherParams,
} from "../services/weatherService";

export const useWeather = (params: IWeatherParams) => {
  const [data, setData] = useState<IWeatherApiResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getWeatherData(params);
      setData(result);
    } catch (err: any) {
      setError(err.message || "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
};
