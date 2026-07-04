import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getPreguntasFrecuentes } from "@/lib/data/site-content";

export async function FaqSection() {
  const preguntas = await getPreguntasFrecuentes();
  if (preguntas.length === 0) return null;

  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Preguntas frecuentes</h2>
        <p className="mt-2 text-muted-foreground">Todo lo que necesitás saber antes de comprar.</p>
      </div>

      <Accordion className="mt-10">
        {preguntas.map((pregunta) => (
          <AccordionItem key={pregunta.id} value={pregunta.id}>
            <AccordionTrigger>{pregunta.pregunta}</AccordionTrigger>
            <AccordionContent>{pregunta.respuesta}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
