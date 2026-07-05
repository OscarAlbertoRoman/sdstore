"use client";

import { useState } from "react";
import { Loader2, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function ReseedButton() {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    if (!confirm("Esto sobreescribe productos, cupones, testimonios y FAQ con el contenido semilla del repositorio. ¿Continuar?")) {
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/admin/reseed", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "No se pudo restaurar el catálogo.");
      toast.success("Catálogo restaurado desde el repositorio.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error inesperado.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button variant="outline" onClick={handleClick} disabled={loading}>
      {loading ? <Loader2 className="size-4 animate-spin" /> : <RefreshCw className="size-4" />}
      Restaurar catálogo de ejemplo
    </Button>
  );
}
