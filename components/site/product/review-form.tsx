"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Star } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export function ReviewForm({ productId }: { productId: string }) {
  const [autorNombre, setAutorNombre] = useState("");
  const [comentario, setComentario] = useState("");
  const [puntuacion, setPuntuacion] = useState(5);
  const [loading, setLoading] = useState(false);
  const [enviado, setEnviado] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, autorNombre, comentario, puntuacion }),
      });
      if (!res.ok) throw new Error();
      setEnviado(true);
      setAutorNombre("");
      setComentario("");
      setPuntuacion(5);
    } catch {
      toast.error("No pudimos enviar tu reseña. Probá de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  if (enviado) {
    return (
      <p className="rounded-xl border border-border/60 bg-muted/30 p-4 text-sm text-muted-foreground">
        ¡Gracias por tu reseña! Se publicará luego de ser revisada.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 rounded-xl border border-border/60 p-4">
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <button key={i} type="button" onClick={() => setPuntuacion(i + 1)} aria-label={`${i + 1} estrellas`}>
            <Star className={cn("size-5", i < puntuacion ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30")} />
          </button>
        ))}
      </div>
      <Input
        required
        placeholder="Tu nombre"
        value={autorNombre}
        onChange={(e) => setAutorNombre(e.target.value)}
      />
      <Textarea
        required
        placeholder="Contanos tu experiencia con este producto..."
        value={comentario}
        onChange={(e) => setComentario(e.target.value)}
        rows={3}
      />
      <Button type="submit" disabled={loading} className="self-start">
        {loading && <Loader2 className="size-4 animate-spin" />}
        Enviar reseña
      </Button>
    </form>
  );
}
