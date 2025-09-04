import { NextResponse } from "next/server";

export type ApiError = {
  code: string;
  message: string;
  status: number;
};

export const API_ERRORS = {
  MISSING_LOCATION: {
    code: "MISSING_LOCATION",
    message: "Se requiere el parámetro 'location'",
    status: 400,
  },
  INVALID_DATE_FORMAT: (field: string): ApiError => ({
    code: "INVALID_DATE_FORMAT",
    message: `El formato de ${field} debe ser YYYY-MM-DD`,
    status: 400,
  }),
  INVALID_DATE_RANGE: {
    code: "INVALID_DATE_RANGE",
    message: "La fecha inicial no puede ser posterior a la fecha final",
    status: 400,
  },
  LOCATION_NOT_FOUND: {
    code: "LOCATION_NOT_FOUND",
    message: "No se encontraron datos para la ubicación especificada",
    status: 404,
  },
  RATE_LIMIT_EXCEEDED: {
    code: "RATE_LIMIT_EXCEEDED",
    message: "Se ha excedido el límite de peticiones a la API",
    status: 429,
  },
  WEATHER_API_ERROR: {
    code: "WEATHER_API_ERROR",
    message: "Error en la API del clima",
    status: 500,
  },
  INTERNAL_SERVER_ERROR: {
    code: "INTERNAL_SERVER_ERROR",
    message: "Error interno del servidor",
    status: 500,
  },
} as const;

export function createErrorResponse(error: ApiError) {
  return NextResponse.json(
    {
      error: {
        code: error.code,
        message: error.message,
      },
    },
    { status: error.status },
  );
}
