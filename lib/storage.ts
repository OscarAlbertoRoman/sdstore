import { put, head } from "@vercel/blob";
import fs from "node:fs/promises";
import path from "node:path";

const useBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN) && process.env.VERCEL === "1";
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
      await writeLocal(collection, fallback);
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

async function readBlob<T>(collection: string, fallback: T): Promise<T> {
  const pathname = blobPathnameFor(collection);
  try {
    const info = await head(pathname);
    const res = await fetch(info.url, { cache: "no-store" });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    await writeBlob(collection, fallback);
    return fallback;
  }
}

async function writeBlob<T>(collection: string, data: T): Promise<void> {
  const pathname = blobPathnameFor(collection);
  await put(pathname, JSON.stringify(data, null, 2), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

/**
 * Lee una colección JSON. En Vercel usa Blob Storage (el filesystem de
 * producción es de solo lectura); en local usa /data/<collection>.json.
 */
export async function readCollection<T>(collection: string, fallback: T): Promise<T> {
  return useBlob ? readBlob(collection, fallback) : readLocal(collection, fallback);
}

export async function writeCollection<T>(collection: string, data: T): Promise<void> {
  return useBlob ? writeBlob(collection, data) : writeLocal(collection, data);
}
