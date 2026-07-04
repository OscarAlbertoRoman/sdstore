import { google } from "googleapis";
import type { Readable } from "node:stream";

function getAuth() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY;

  if (!email || !privateKey) {
    throw new Error("Credenciales de Google Drive no configuradas.");
  }

  return new google.auth.JWT({
    email,
    key: privateKey.replace(/\\n/g, "\n"),
    scopes: ["https://www.googleapis.com/auth/drive.readonly"],
  });
}

/**
 * Descarga un archivo de Drive como stream, sin exponer nunca su fileId o
 * URL real al cliente: el llamador debe hacer streaming proxy de la
 * respuesta a través de una ruta propia (ver app/api/download/[token]).
 */
export async function obtenerArchivoDrive(fileId: string): Promise<{
  stream: Readable;
  nombre: string;
  mimeType: string;
  tamanio?: string;
}> {
  const drive = google.drive({ version: "v3", auth: getAuth() });

  const metadata = await drive.files.get({
    fileId,
    fields: "name, mimeType, size",
  });

  const file = await drive.files.get({ fileId, alt: "media" }, { responseType: "stream" });

  return {
    stream: file.data as Readable,
    nombre: metadata.data.name ?? "descarga",
    mimeType: metadata.data.mimeType ?? "application/octet-stream",
    tamanio: metadata.data.size ?? undefined,
  };
}
