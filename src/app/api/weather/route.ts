import { type NextRequest, NextResponse } from "next/server";
import { API_ERRORS, createErrorResponse } from "@/utils/api-response";
import {
  VISUAL_CROSSING_API_KEY,
  VISUAL_CROSSING_API_URL,
} from "@/utils/constants";
import { isValidDate } from "@/utils/date";

/**
 * Endpoint para obtener datos del clima
 * @param request - Objeto NextRequest con los parámetros de la petición
 * @returns Respuesta JSON con los datos del clima o mensaje de error
 *
 * Parámetros de consulta:
 * @param location - Ciudad o coordenadas (ej: "london" o "51.50735,-0.12776")
 * @param date1 - Fecha inicial en formato YYYY-MM-DD (opcional)
 * @param date2 - Fecha final en formato YYYY-MM-DD (opcional, requiere date1)
 */
export async function GET(request: NextRequest) {
  try {
    const { nextUrl } = request;
    const location = nextUrl.searchParams.get("location") ?? "london";
    const dates = {
      date1: nextUrl.searchParams.get("date1"),
      date2: nextUrl.searchParams.get("date2"),
    };

    // Si date2 está presente pero date1 no, ignoramos date2
    if (!dates.date1) dates.date2 = null;

    // Validar el formato de las fechas presentes
    for (const [key, value] of Object.entries(dates)) {
      if (value && !isValidDate(value)) {
        return createErrorResponse(API_ERRORS.INVALID_DATE_FORMAT(key));
      }
    }

    // Validar el rango de fechas si ambas están presentes
    if (dates.date1 && dates.date2) {
      const startDate = new Date(dates.date1);
      const endDate = new Date(dates.date2);
      if (startDate > endDate)
        return createErrorResponse(API_ERRORS.INVALID_DATE_RANGE);
    }

    // Construir el rango de fechas para la URL
    const dateRange = dates.date1
      ? `/${dates.date1}${dates.date2 ? `/${dates.date2}` : ""}`
      : "";

    // Construir la URL completa para la petición a la API del clima
    const url = `${VISUAL_CROSSING_API_URL}/${location}${dateRange}?unitGroup=metric&lang=es&include=hours&key=${VISUAL_CROSSING_API_KEY}&contentType=json`;
    const response = await fetch(url);

    // Manejo de errores de la API
    if (!response.ok) {
      if (response.status === 404)
        return createErrorResponse(API_ERRORS.LOCATION_NOT_FOUND);
      if (response.status === 429)
        return createErrorResponse(API_ERRORS.RATE_LIMIT_EXCEEDED);
      return createErrorResponse({
        ...API_ERRORS.WEATHER_API_ERROR,
        status: response.status,
      });
    }

    const data = await response.json();
    return NextResponse.json({ data });
  } catch (error) {
    console.error("Error en la ruta de la API del clima:", error);
    return createErrorResponse(API_ERRORS.INTERNAL_SERVER_ERROR);
  }
}
