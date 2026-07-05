import { NextResponse } from "next/server";

/**
 * Envuelve un handler de API route para que cualquier excepción no
 * controlada (ej. falla de storage por Vercel Blob mal configurado) devuelva
 * un JSON de error prolijo en vez de una respuesta vacía/no-JSON que rompe
 * el `res.json()` del cliente.
 */
export function withErrorHandling<Args extends unknown[]>(
  handler: (...args: Args) => Promise<Response>
): (...args: Args) => Promise<Response> {
  return async (...args: Args) => {
    try {
      return await handler(...args);
    } catch (err) {
      console.error("Error inesperado en API route:", err);
      return NextResponse.json(
        { error: "Ocurrió un error inesperado en el servidor. Probá de nuevo en un momento." },
        { status: 500 }
      );
    }
  };
}
