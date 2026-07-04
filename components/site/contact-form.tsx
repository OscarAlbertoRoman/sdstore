"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, email, mensaje }),
      });
      if (!res.ok) throw new Error();
      toast.success("¡Mensaje enviado! Te respondemos a la brevedad.");
      setNombre("");
      setEmail("");
      setMensaje("");
    } catch {
      toast.error("No pudimos enviar tu mensaje. Probá de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-1.5">
        <Label htmlFor="nombre">Nombre</Label>
        <Input id="nombre" required value={nombre} onChange={(e) => setNombre(e.target.value)} />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="mensaje">Mensaje</Label>
        <Textarea id="mensaje" required rows={5} value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
      </div>
      <Button type="submit" disabled={loading} className="self-start">
        {loading ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
        Enviar mensaje
      </Button>
    </form>
  );
}
