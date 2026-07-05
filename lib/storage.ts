import { put, get } from "@vercel/blob";
import fs from "node:fs/promises";
import path from "node:path";

// Vercel conecta el store con un token estático (BLOB_READ_WRITE_TOKEN) o,
// en integraciones más nuevas, con autenticación OIDC (BLOB_STORE_ID +
// VERCEL_OIDC_TOKEN, este último inyectado en runtime). El SDK de
// @vercel/blob detecta y usa OIDC automáticamente cuando está disponible.
const useBlob =
  Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID) && process.env.VERCEL === "1";
const LOCAL_DATA_DIR = path.join(process.cwd(), "data");

function blobPathnameFor(collection: string) {
  return `sdstore-data/${collection}.json`;
}

async function readLocal<T>(collection: string, fallback: T): Promise<T> {
  const filePath = path.join(LOCAL_DATA_DIR, `${collection}.json`);
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") {
      // Intenta crear el archivo con el valor por defecto (comportamiento normal
      // en desarrollo local). Si el filesystem es de solo lectura (ej. Vercel sin
      // BLOB_READ_WRITE_TOKEN configurado), no hace fallar la lectura por eso:
      // simplemente devuelve el valor por defecto en memoria para esta request.
      await writeLocal(collection, fallback).catch((writeErr) => {
        console.warn(
          `No se pudo crear data/${collection}.json (¿filesystem de solo lectura? configurá Vercel Blob):`,
          writeErr
        );
      });
      return fallback;
    }
    throw err;
  }
}

async function writeLocal<T>(collection: string, data: T): Promise<void> {
  const filePath = path.join(LOCAL_DATA_DIR, `${collection}.json`);
  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
}

/**
 * Un Blob store nuevo arranca vacío: no hay ninguna migración que copie ahí
 * el contenido semilla (`data/products.json`, `data/coupons.json`, etc.) que
 * sí viene commiteado en el repo. Por eso, cuando todavía no existe el blob
 * de una colección, se usa el archivo local (bundleado en el deploy) como
 * semilla en vez de un array vacío — y se persiste a Blob para no repetir
 * esta lectura. Para colecciones que son puro estado de runtime (orders,
 * customers, reviews, newsletter, contact-messages) el archivo local no
 * existe (están en .gitignore), así que ahí sí se usa `fallback`.
 */
async function seedFallback<T>(collection: string, fallback: T): Promise<T> {
  const filePath = path.join(LOCAL_DATA_DIR, `${collection}.json`);
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function readBlob<T>(collection: string, fallback: T): Promise<T> {
  const pathname = blobPathnameFor(collection);
  try {
    const result = await get(pathname, { access: "private" });
    if (!result || !result.stream) {
      const seed = await seedFallback(collection, fallback);
      await writeBlob(collection, seed);
      return seed;
    }
    const text = await new Response(result.stream).text();
    return JSON.parse(text) as T;
  } catch {
    const seed = await seedFallback(collection, fallback);
    await writeBlob(collection, seed);
    return seed;
  }
}

async function writeBlob<T>(collection: string, data: T): Promise<void> {
  const pathname = blobPathnameFor(collection);
  await put(pathname, JSON.stringify(data, null, 2), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

/**
 * Lee una colección JSON. En Vercel usa Vercel Blob en modo **private** (los
 * datos incluyen emails de clientes y montos de compra, así que nunca deben
 * quedar en una URL pública) — la lectura se hace autenticada vía `get()`,
 * nunca con la URL pública del blob. En local usa /data/<collection>.json.
 */
export async function readCollection<T>(collection: string, fallback: T): Promise<T> {
  return useBlob ? readBlob(collection, fallback) : readLocal(collection, fallback);
}

export async function writeCollection<T>(collection: string, data: T): Promise<void> {
  return useBlob ? writeBlob(collection, data) : writeLocal(collection, data);
}

/**
 * Fuerza a recargar una colección desde su archivo semilla local
 * (`data/<collection>.json`) y sobreescribir Blob con ese contenido. Sirve
 * para recuperarse de un Blob store que ya quedó "creado" vacío antes de que
 * existiera la semilla automática (ver `seedFallback`), caso en el que la
 * semilla ya no se dispara sola porque el blob deja de estar "no encontrado".
 * No hace nada si no se está usando Blob (en local el archivo ya es la
 * fuente de verdad).
 */
export async function reseedCollectionFromLocalFile(collection: string): Promise<boolean> {
  if (!useBlob) return false;
  const filePath = path.join(LOCAL_DATA_DIR, `${collection}.json`);
  const raw = await fs.readFile(filePath, "utf-8");
  await writeBlob(collection, JSON.parse(raw));
  return true;
}
