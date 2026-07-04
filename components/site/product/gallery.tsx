"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function ProductGallery({ imagenes, nombre }: { imagenes: string[]; nombre: string }) {
  const [activa, setActiva] = useState(0);

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-muted">
        <Image src={imagenes[activa]} alt={nombre} fill unoptimized className="object-cover" priority />
      </div>
      {imagenes.length > 1 && (
        <div className="flex gap-2">
          {imagenes.map((imagen, index) => (
            <button
              key={imagen}
              onClick={() => setActiva(index)}
              className={cn(
                "relative size-16 shrink-0 overflow-hidden rounded-lg border-2 bg-muted",
                activa === index ? "border-brand" : "border-transparent"
              )}
              aria-label={`Ver imagen ${index + 1}`}
            >
              <Image src={imagen} alt="" fill unoptimized className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
